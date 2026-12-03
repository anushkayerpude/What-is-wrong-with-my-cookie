"""
FastAPI inference & continuous-learning server for What Is Wrong With My Cookie?

Endpoints:
  - POST /api/analyze        : Run MobileNetV3 CV inference on a camera/uploaded frame
  - POST /api/feedback       : Save labeled scan to dataset/ & auto-trigger retraining
  - POST /api/retrain        : Manually trigger background retraining
  - GET  /api/retrain-status : Inspect new-image counter, active model, and training status
  - GET  /*                  : Serve static frontend (index.html, styles.css, app.js, recipes.js, assets/)
"""

import base64
import io
import json
import os
import random
import subprocess
import sys
import threading
import time
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from PIL import Image
from pydantic import BaseModel
import torch
import torch.nn as nn
from torchvision import models, transforms

ROOT = Path(__file__).resolve().parent.parent
MODEL_DIR = ROOT / "backend" / "models"
DATASET_DIR = ROOT / "dataset"
STATE_PATH = ROOT / "training" / "retrain_state.json"
TRAIN_SCRIPT = ROOT / "training" / "train.py"

RETRAIN_THRESHOLD = int(os.environ.get("RETRAIN_THRESHOLD", "10"))

app = FastAPI(title="What Is Wrong With My Cookie? CV API")

INFER_TF = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
])

# Condition -> structured diagnosis defaults (merged with recipe context)
CONDITION_TEMPLATES = {
    "ideal": {
        "severity": "ok",
        "title": "Prep looks on track!",
        "detail": "Colour, surface texture, and consistency match the ideal reference for this stage.",
        "texture": "Balanced",
        "colour": "Healthy tone",
        "consistency": "Cohesive",
        "correction": "Continue to the next step — no correction needed right now.",
        "reminders": ["Keep following the visual cues for the next stage"],
    },
    "dry_crumbly": {
        "severity": "critical",
        "title": "Mixture looks overly dry & crumbly",
        "detail": "Detected fragmented dry crumbs instead of a cohesive dough or batter.",
        "texture": "Dry & sandy",
        "colour": "Too pale",
        "consistency": "Under-hydrated",
        "correction": "Add 1–2 tbsp milk or melted butter and fold gently until unified.",
        "reminders": ["Did you put sugar in it?", "Did you add the egg / binder?"],
    },
    "too_runny": {
        "severity": "warning",
        "title": "Batter looks overly thin / runny",
        "detail": "Excess surface sheen and fluid spread indicate too much liquid or under-measured dry base.",
        "texture": "Watery",
        "colour": "Glossy / pale",
        "consistency": "Over-hydrated",
        "correction": "Fold in 1–2 tbsp flour (or dry base) and let rest 5–10 minutes to thicken.",
        "reminders": ["Check liquid measurement", "Did you add leavener?"],
    },
    "burnt_edges": {
        "severity": "critical",
        "title": "Edges darkening too fast / scorching",
        "detail": "Detected deep charred rims compared to the center.",
        "texture": "Crisp / scorched rim",
        "colour": "Dark brown edges",
        "consistency": "Uneven bake",
        "correction": "Pull from heat immediately or lower oven temp by 15°C and tent loosely with foil.",
        "reminders": ["Check oven rack position", "Transfer off hot tray to cool"],
    },
    "overbaked": {
        "severity": "critical",
        "title": "Surface looks overbaked & dry",
        "detail": "Deep browning across the surface suggests excess heat or bake time.",
        "texture": "Dry / brittle",
        "colour": "Over-darkened",
        "consistency": "Over-set",
        "correction": "Remove from heat now; brush warm cakes with simple syrup or serve with cream/ice cream.",
        "reminders": ["Check timer earlier next batch"],
    },
    "uneven_browning": {
        "severity": "warning",
        "title": "Uneven browning detected",
        "detail": "One side is browning faster than the rest.",
        "texture": "Patchy crust",
        "colour": "Uneven golden",
        "consistency": "Hot-spot bake",
        "correction": "Rotate the tray 180° on the center rack.",
        "reminders": ["Rotate pan mid-bake"],
    },
    "mistake": {
        "severity": "warning",
        "title": "Mixing inconsistency detected",
        "detail": "Clumps or uneven dispersion spotted during mixing.",
        "texture": "Clumpy / uneven",
        "colour": "Patchy",
        "consistency": "Separated",
        "correction": "Sift or whisk briskly for 30–45 seconds until smooth and uniform.",
        "reminders": ["Scrape down bowl sides", "Check ingredient temperatures"],
    },
}


class ModelManager:
    def __init__(self) -> None:
        self.lock = threading.Lock()
        self.device = torch.device("mps" if getattr(torch.backends, "mps", None) and torch.backends.mps.is_available() else "cpu")
        self.model: nn.Module | None = None
        self.idx_to_class: dict[str, str] = {}
        self.is_training = False
        self.last_train_status = "idle"
        self.load_model()

    def load_model(self) -> None:
        weights_path = MODEL_DIR / "dessert_cv.pt"
        classes_path = MODEL_DIR / "classes.json"
        if not weights_path.exists() or not classes_path.exists():
            return

        ckpt = torch.load(weights_path, map_location="cpu")
        idx_to_class = json.loads(classes_path.read_text())
        num_classes = int(ckpt.get("num_classes", len(idx_to_class)))

        model = models.mobilenet_v3_large(weights=None)
        model.classifier[-1] = nn.Linear(model.classifier[-1].in_features, num_classes)
        model.load_state_dict(ckpt["state_dict"])
        model.eval().to(self.device)

        with self.lock:
            self.model = model
            self.idx_to_class = idx_to_class

    def predict(self, img: Image.Image, dessert_id: str, stage: str) -> tuple[str, float]:
        with self.lock:
            model = self.model
            idx_to_class = dict(self.idx_to_class)

        if model is None or not idx_to_class:
            raise HTTPException(status_code=503, detail="Model not trained yet.")

        tensor = INFER_TF(img).unsqueeze(0).to(self.device)
        with torch.no_grad():
            logits = model(tensor)[0]

        # Narrow candidates to (dessert_id, stage) -> dessert_id -> all classes
        exact_idxs = [int(i) for i, lbl in idx_to_class.items() if lbl.startswith(f"{dessert_id}/{stage}/")]
        item_idxs = [int(i) for i, lbl in idx_to_class.items() if lbl.startswith(f"{dessert_id}/")]
        candidate_idxs = exact_idxs or item_idxs or list(range(len(idx_to_class)))

        sub_logits = logits[candidate_idxs]
        probs = torch.softmax(sub_logits, dim=0)
        best_pos = int(probs.argmax().item())
        best_idx = candidate_idxs[best_pos]
        confidence = float(probs[best_pos].item())
        return idx_to_class[str(best_idx)], confidence


manager = ModelManager()


def read_retrain_state() -> dict:
    if STATE_PATH.exists():
        try:
            return json.loads(STATE_PATH.read_text())
        except Exception:
            pass
    return {"new_images_since_train": 0, "last_trained_at": None}


def write_retrain_state(state: dict) -> None:
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATE_PATH.write_text(json.dumps(state, indent=2))


def trigger_background_retrain() -> bool:
    if manager.is_training:
        return False

    def _worker():
        manager.is_training = True
        manager.last_train_status = "training"
        try:
            proc = subprocess.run(
                [sys.executable, str(TRAIN_SCRIPT), "--epochs", "4", "--batch-size", "32", "--auto-promote"],
                cwd=str(ROOT),
                capture_output=True,
                text=True,
            )
            if proc.returncode == 0:
                manager.load_model()
                state = read_retrain_state()
                state["new_images_since_train"] = 0
                state["last_trained_at"] = time.strftime("%Y-%m-%dT%H:%M:%S")
                write_retrain_state(state)
                manager.last_train_status = "promoted_or_checked"
            else:
                manager.last_train_status = f"error: {proc.stderr[-300:]}"
        finally:
            manager.is_training = False

    threading.Thread(target=_worker, daemon=True).start()
    return True


def decode_base64_image(data_url: str) -> Image.Image:
    b64 = data_url.split(",", 1)[1] if "," in data_url else data_url
    return Image.open(io.BytesIO(base64.b64decode(b64))).convert("RGB")


class AnalyzeRequest(BaseModel):
    image: str
    dessertId: str
    stage: str
    diet: str = "classic"
    missingIngredients: list[str] = []


class FeedbackRequest(BaseModel):
    image: str
    dessertId: str
    stage: str
    condition: str


@app.post("/api/analyze")
def analyze(req: AnalyzeRequest):
    img = decode_base64_image(req.image)
    pred_class, conf = manager.predict(img, req.dessertId, req.stage)
    parts = pred_class.split("/")
    condition = parts[2] if len(parts) >= 3 else "ideal"

    template = CONDITION_TEMPLATES.get(condition, CONDITION_TEMPLATES["mistake"]).copy()
    reminders = list(template["reminders"])
    if "white_sugar" in req.missingIngredients:
        reminders.insert(0, "Did you add your sugar substitute?")

    return {
        **template,
        "confidence": f"{round(conf * 100)}%",
        "predictedClass": pred_class,
        "condition": condition,
        "reminders": reminders,
    }


@app.post("/api/feedback")
def feedback(req: FeedbackRequest):
    img = decode_base64_image(req.image)
    split = "val" if random.random() < 0.15 else "train"
    safe_cond = "".join(c for c in req.condition if c.isalnum() or c == "_") or "ideal"
    out_dir = DATASET_DIR / split / req.dessertId / req.stage / safe_cond
    out_dir.mkdir(parents=True, exist_ok=True)
    out_path = out_dir / f"user_{int(time.time() * 1000)}.jpg"
    img.resize((224, 224), Image.LANCZOS).save(out_path, "JPEG", quality=92)

    state = read_retrain_state()
    state["new_images_since_train"] = int(state.get("new_images_since_train", 0)) + 1
    write_retrain_state(state)

    triggered = False
    if state["new_images_since_train"] >= RETRAIN_THRESHOLD:
        triggered = trigger_background_retrain()

    return {
        "saved": str(out_path.relative_to(ROOT)),
        "newImages": state["new_images_since_train"],
        "threshold": RETRAIN_THRESHOLD,
        "retrainTriggered": triggered,
    }


@app.post("/api/retrain")
def retrain_now():
    started = trigger_background_retrain()
    return {"started": started, "isTraining": manager.is_training}


@app.get("/api/retrain-status")
def retrain_status():
    state = read_retrain_state()
    metrics_path = MODEL_DIR / "metrics.json"
    metrics = json.loads(metrics_path.read_text()) if metrics_path.exists() else {}
    return {
        "newImages": state.get("new_images_since_train", 0),
        "threshold": RETRAIN_THRESHOLD,
        "isTraining": manager.is_training,
        "lastTrainStatus": manager.last_train_status,
        "lastTrainedAt": state.get("last_trained_at"),
        "activeValAcc": metrics.get("val_acc"),
        "numClasses": len(manager.idx_to_class),
    }


app.mount("/", StaticFiles(directory=str(ROOT), html=True), name="static")
