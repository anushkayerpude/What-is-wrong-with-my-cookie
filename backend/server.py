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

from fastapi import FastAPI, HTTPException, Request
from fastapi.staticfiles import StaticFiles
import numpy as np
from PIL import Image, ImageFilter
from pydantic import BaseModel
import torch
import torch.nn as nn
from torchvision import models, transforms

ROOT = Path(__file__).resolve().parent.parent
MODEL_DIR = ROOT / "backend" / "models"
DIAGNOSTICS_PATH = ROOT / "backend" / "diagnostics_map.json"
DATASET_DIR = ROOT / "dataset"
STATE_PATH = ROOT / "training" / "retrain_state.json"
TRAIN_SCRIPT = ROOT / "training" / "train.py"

RETRAIN_THRESHOLD = int(os.environ.get("RETRAIN_THRESHOLD", "10"))

app = FastAPI(title="What Is Wrong With My Cookie? CV API")


@app.middleware("http")
async def disable_static_cache(request: Request, call_next):
    response = await call_next(request)
    if request.url.path == "/" or request.url.path.endswith((".html", ".css", ".js")):
        response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0"
    return response

INFER_TF = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
])


def load_diagnostics_map() -> dict:
    if DIAGNOSTICS_PATH.exists():
        return json.loads(DIAGNOSTICS_PATH.read_text())
    return {}


class ModelManager:
    def __init__(self) -> None:
        self.lock = threading.Lock()
        self.device = torch.device(
            "mps" if getattr(torch.backends, "mps", None) and torch.backends.mps.is_available() else "cpu"
        )
        self.model: nn.Module | None = None
        self.idx_to_class: dict[str, str] = {}
        self.active_val_acc: float | None = None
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
            self.active_val_acc = ckpt.get("val_acc")

    def predict(self, img: Image.Image, dessert_id: str, stage: str) -> tuple[str, float]:
        with self.lock:
            model = self.model
            idx_to_class = dict(self.idx_to_class)

        if model is None or not idx_to_class:
            raise HTTPException(status_code=503, detail="Model not trained yet.")

        tensor = INFER_TF(img).unsqueeze(0).to(self.device)
        with torch.no_grad():
            logits = model(tensor)[0]

        exact_idxs = [int(i) for i, lbl in idx_to_class.items() if lbl.startswith(f"{dessert_id}/{stage}/")]
        item_idxs = [int(i) for i, lbl in idx_to_class.items() if lbl.startswith(f"{dessert_id}/")]
        candidate_idxs = exact_idxs or item_idxs or list(range(len(idx_to_class)))

        sub_logits = logits[candidate_idxs]
        sub_probs = torch.softmax(sub_logits, dim=0)
        global_probs = torch.softmax(logits, dim=0)
        best_pos = int(sub_probs.argmax().item())
        best_idx = candidate_idxs[best_pos]
        # Avoid artificial 100% confidence when only 1 class exists for a dessert/stage
        confidence = float(global_probs[best_idx].item()) if len(candidate_idxs) == 1 else float(sub_probs[best_pos].item())
        return idx_to_class[str(best_idx)], confidence


manager = ModelManager()


def count_train_images() -> int:
    train_dir = DATASET_DIR / "train"
    return sum(1 for p in train_dir.rglob("*") if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"})


def read_retrain_state() -> dict:
    if STATE_PATH.exists():
        try:
            return json.loads(STATE_PATH.read_text())
        except Exception:
            pass
    state = {"last_image_count": count_train_images(), "last_trained_at": None}
    write_retrain_state(state)
    return state


def write_retrain_state(state: dict) -> None:
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    STATE_PATH.write_text(json.dumps(state, indent=2))


# Ensure retrain_state.json baseline is captured before any feedback images arrive
if not STATE_PATH.exists():
    write_retrain_state({"last_image_count": count_train_images(), "last_trained_at": None})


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
                write_retrain_state({
                    "last_image_count": count_train_images(),
                    "last_trained_at": time.strftime("%Y-%m-%dT%H:%M:%S"),
                })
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


def analyze_visual_features(img: Image.Image, dessert_id: str, stage: str) -> dict:
    """Extract real pixel-level colour, texture, and consistency metrics from the center ROI."""
    rgb = img.resize((224, 224), Image.BILINEAR)
    # Center 70% crop to focus on the bowl/tray rather than kitchen counter
    roi = rgb.crop((34, 34, 190, 190))
    arr = np.asarray(roi, dtype=np.float32)

    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    luminance = float(np.mean(0.299 * r + 0.587 * g + 0.114 * b))
    warmth = float(np.mean(r - b))  # positive = golden/brown/warm, negative = cool/pale
    dark_ratio = float(np.mean((r < 55) & (g < 45) & (b < 40)))
    highlight_ratio = float(np.mean((r > 235) & (g > 235) & (b > 235)))

    edges = np.asarray(roi.convert("L").filter(ImageFilter.FIND_EDGES), dtype=np.float32)
    edge_score = float(np.mean(edges))  # higher = rougher/more crumbly/textured

    # Determine condition override from real visual signals when stage/cues are clear
    inferred_condition = None
    dark_desserts = {"brownies", "muffins", "mousse", "hot_chocolate", "gulab_jamun", "black_forest", "lava_cake", "tiramisu"}
    is_naturally_dark = dessert_id in dark_desserts

    if stage in ("baking", "finished") and not is_naturally_dark and dark_ratio > 0.55 and luminance < 75:
        inferred_condition = "burnt_edges"
    elif stage in ("baking", "finished") and not is_naturally_dark and luminance > 195 and warmth < 22:
        inferred_condition = "uneven_browning"
    elif stage in ("mixing", "batter") and edge_score > 34 and highlight_ratio < 0.03:
        inferred_condition = "dry_crumbly"
    elif stage in ("mixing", "batter") and highlight_ratio > 0.12 and edge_score < 22:
        inferred_condition = "too_runny"

    # Human-readable real metrics from the uploaded/camera frame
    if dark_ratio > 0.55 and luminance < 75 and not is_naturally_dark:
        colour_label = f"Dark / Scorched ({round(dark_ratio * 100)}% charred)"
    elif luminance > 190 and warmth < 22:
        colour_label = f"Pale (L={round(luminance)})"
    elif warmth > 30:
        colour_label = f"Warm Golden (L={round(luminance)})"
    else:
        colour_label = f"Balanced Tone (L={round(luminance)})"

    if edge_score > 34:
        texture_label = f"Coarse / Crumbly (edge={round(edge_score)})"
    elif edge_score < 16:
        texture_label = f"Smooth / Glossy (edge={round(edge_score)})"
    else:
        texture_label = f"Uniform (edge={round(edge_score)})"

    if highlight_ratio > 0.12:
        consistency_label = f"Wet / Glossy ({round(highlight_ratio * 100)}% sheen)"
    elif edge_score > 36 and highlight_ratio < 0.02:
        consistency_label = "Dry / Fragmented"
    else:
        consistency_label = "Cohesive"

    return {
        "inferred_condition": inferred_condition,
        "colour": colour_label,
        "texture": texture_label,
        "consistency": consistency_label,
        "luminance": round(luminance, 1),
        "edgeScore": round(edge_score, 1),
    }


@app.post("/api/analyze")
def analyze(req: AnalyzeRequest):
    img = decode_base64_image(req.image)
    pred_class, conf = manager.predict(img, req.dessertId, req.stage)
    parts = pred_class.split("/")
    model_condition = parts[2] if len(parts) >= 3 else "ideal"

    cv = analyze_visual_features(img, req.dessertId, req.stage)
    condition = model_condition if model_condition != "ideal" else (cv["inferred_condition"] or "ideal")

    diag_map = load_diagnostics_map()
    if condition != model_condition:
        template = (diag_map.get(condition) or diag_map.get("mistake") or {}).copy()
    else:
        template = (diag_map.get(pred_class) or diag_map.get(condition) or diag_map.get("mistake") or {}).copy()
    reminders = list(template.get("reminders", []))
    if "white_sugar" in req.missingIngredients:
        reminders.insert(0, "Did you add your sugar substitute?")

    return {
        **template,
        "texture": cv["texture"],
        "colour": cv["colour"],
        "consistency": cv["consistency"],
        "confidence": f"{round(conf * 100)}%",
        "predictedClass": pred_class,
        "condition": condition,
        "reminders": reminders,
        "source": "live_cv",
    }


@app.post("/api/feedback")
def feedback(req: FeedbackRequest):
    state = read_retrain_state()
    img = decode_base64_image(req.image)
    split = "val" if random.random() < 0.15 else "train"
    safe_cond = "".join(c for c in req.condition if c.isalnum() or c == "_") or "ideal"
    out_dir = DATASET_DIR / split / req.dessertId / req.stage / safe_cond
    out_dir.mkdir(parents=True, exist_ok=True)
    out_path = out_dir / f"user_{int(time.time() * 1000)}.jpg"
    img.resize((224, 224), Image.LANCZOS).save(out_path, "JPEG", quality=92)

    new_images = max(0, count_train_images() - int(state.get("last_image_count", 0)))
    triggered = False
    if new_images >= RETRAIN_THRESHOLD:
        triggered = trigger_background_retrain()

    return {
        "saved": str(out_path.relative_to(ROOT)),
        "newImages": new_images,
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
    new_images = max(0, count_train_images() - int(state.get("last_image_count", 0)))
    metrics_path = MODEL_DIR / "metrics.json"
    metrics = json.loads(metrics_path.read_text()) if metrics_path.exists() else {}
    return {
        "newImages": new_images,
        "threshold": RETRAIN_THRESHOLD,
        "isTraining": manager.is_training,
        "lastTrainStatus": manager.last_train_status,
        "lastTrainedAt": state.get("last_trained_at"),
        "activeValAcc": metrics.get("val_acc", manager.active_val_acc),
        "numClasses": len(manager.idx_to_class),
    }


app.mount("/", StaticFiles(directory=str(ROOT), html=True), name="static")
