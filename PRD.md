# Product Requirements Document (PRD)
## What Is Wrong With My Cookie? — Dessert CV Assistant

**Version:** 1.0  
**Repository:** `What-is-wrong-with-my-cookie`  
**Status:** Frontend Complete • Dataset & ML Backend In Progress

---

## 1. Product Vision & Problem Statement
Home bakers often ruin desserts mid-prep due to subtle visual mistakes—under-creamed butter, overly dry or runny batter, over-spreading dough, or scorching edges—and only realize it after baking finishes.

**What Is Wrong With My Cookie?** is a **desserts-only computer-vision baking assistant** styled as an illuminated Veda manuscript with watercolor dessert art. It adapts recipes to the user's batch size, dietary needs, and available pantry ingredients, then inspects bowls and baking trays via camera mid-recipe to diagnose **texture**, **colour**, and **consistency** issues and provide **instant corrections** and forgotten-ingredient reminders.

---

## 2. Core User Flow (3-Step Manuscript)
1. **Step I — Pick Dessert (`view-select`)**:
   - Browse desserts-only categories (`All Desserts`, `Cookies & Bars`, `Cakes & Loaves`, `Chilled & Creamy`, `Griddle & Tarts`, `Mithai & Warm`).
   - Each card displays a watercolor illustration (`assets/`), yield, and prep time.
2. **Step II — Needs & Pantry (`view-configure`)**:
   - **Batch Scaling:** Preset sizes + `0.5×` to `4×` multiplier stepper.
   - **Dietary Needs:** `Classic (With Egg)`, `Eggless`, `High-Protein`, `Vegan / Dairy-Free`.
   - **Pantry Checklist:** Unchecking an ingredient triggers live smart substitutions (`swap-preview`).
3. **Step III — Folio & Live Vision Scan (`view-bake`)**:
   - Interactive preparation verses with visual cues + scaled ingredient/swap list.
   - **Live Vision Oracle:** User selects current stage (`mixing`, `batter`, `baking`, `finished`), enables webcam (`getUserMedia`) or uploads a photo, and runs **Inspect & Diagnose Now**.

---

## 3. Functional Requirements

| ID | Requirement | Status |
|---|---|---|
| **FR-1** | Desserts-only catalog with category tabs & watercolor plates (16 desserts) | Done (`index.html`, `recipes.js`) |
| **FR-2** | Dynamic recipe scaling, dietary adaptation (`DIET_RULES`), and pantry swap engine | Done (`recipes.js`, `app.js`) |
| **FR-3** | Live webcam capture (`captureCurrentFrame`), image upload fallback, and demo simulation | Done (`app.js`) |
| **FR-4** | Dataset directory tree (`train/`, `val/`, `test/` × 16 desserts × stages × defect classes) | Done (`dataset/`) |
| **FR-5** | PyTorch/`timm` CV training pipeline outputting `dessert_cv.pt` & `classes.json` | Planned (`training/train.py`) |
| **FR-6** | FastAPI inference backend (`POST /api/analyze`) + static file serving | Planned (`backend/server.py`) |
| **FR-7** | Frontend integration replacing simulated `analyzeDessertFrame()` with `fetch("/api/analyze")` | Planned (`app.js`) |

---

## 4. Technical Architecture

```text
What-is-wrong-with-my-cookie/
├── index.html, styles.css, app.js, recipes.js   # Frontend UI & recipe engine
├── assets/                                      # Watercolor dessert illustrations
├── dataset/
│   ├── raw/                                     # Unsorted collected photos
│   ├── train/<dessert>/<stage>/<condition>/     # ~70% training split
│   ├── val/<dessert>/<stage>/<condition>/       # ~15% validation split
│   └── test/<dessert>/<stage>/<condition>/      # ~15% held-out test split
├── training/
│   └── train.py                                 # Model fine-tuning & export
└── backend/
    ├── server.py                                # FastAPI app + /api/analyze
    ├── diagnostics_map.json                     # Class -> remedy & reminders
    └── models/                                  # dessert_cv.pt + classes.json
```

---

## 5. Dataset & Labeling Requirements
- **Scope:** Start with `cookies` and `brownies` as MVP, then expand across all 16 desserts.
- **Volume:** 50–150 labeled photos per `(dessert, stage, condition)` class across varied kitchen lighting and bowl/tray angles.
- **Stage & Condition Taxonomy:**
  - `mixing`: `ideal`, `mistake` (plus `grainy_undercreamed` for `cookies`)
  - `batter`: `ideal`, `dry_crumbly`, `too_runny`
  - `baking`: `ideal`, `uneven_browning` (plus `over_spread` for `cookies`)
  - `finished`: `ideal`, `overbaked` (plus `burnt_edges` for `cookies`)
- **Git Policy:** `.gitignore` ignores heavy image files (`*.jpg`, `*.png`, `*.webp`) inside `dataset/` while `.gitkeep` preserves the directory tree.

---

## 6. Model Training & Inference Requirements
- **Backbone:** Pretrained lightweight CNN (`efficientnet_b0` or `mobilenetv3_large_100` via `timm`) for fast CPU/GPU inference.
- **Input Size:** `224×224` RGB with ImageNet normalization.
- **Augmentation:** `RandomRotation`, `RandomHorizontalFlip`, `RandomResizedCrop` (avoid heavy `ColorJitter` so colour-based baking mistakes remain detectable).
- **Artifacts:** Save trained weights to `backend/models/dessert_cv.pt` and index-to-label map to `backend/models/classes.json`.
- **Non-Functional Targets:**
  - Inference latency `< 500 ms` per frame on local CPU.
  - Validation top-1 accuracy `≥ 85%` on MVP classes before full rollout.

---

## 7. Backend API Contract (`POST /api/analyze`)

**Request (`application/json`):**
```json
{
  "image": "data:image/jpeg;base64,...",
  "dessertId": "cookies",
  "stage": "batter",
  "diet": "classic",
  "missingIngredients": ["white_sugar"]
}
```

**Response (`200 OK`):**
```json
{
  "severity": "critical",
  "confidence": "94%",
  "title": "Dough looks overly dry & crumbly",
  "detail": "Detected sandy crumbs instead of cohesive dough.",
  "texture": "Dry & sandy",
  "colour": "Too pale",
  "consistency": "Under-hydrated",
  "correction": "Add 1–2 tbsp milk or melted butter and fold gently.",
  "reminders": ["Did you put sugar in it?", "Did you add the egg / binder?"]
}
```
*Note: `severity` must be `"ok"`, `"warning"`, or `"critical"` to match `renderDiagnosis()` in `app.js`.*

---

## 8. Implementation Milestones
1. **Phase 1 — Data Collection:** Populate `dataset/{train,val,test}/cookies/...` and `brownies/...`.
2. **Phase 2 — Environment Setup:** Create `.venv` with `torch`, `torchvision`, `timm`, `fastapi`, `uvicorn`, `pillow`.
3. **Phase 3 — Model Training:** Implement `training/train.py`, train MVP model, and export `dessert_cv.pt` + `classes.json`.
4. **Phase 4 — Backend API:** Implement `backend/diagnostics_map.json` and `backend/server.py`.
5. **Phase 5 — Frontend Wiring & E2E Test:** Update `analyzeDessertFrame()` in `app.js` to call `/api/analyze`, run `uvicorn backend.server:app --reload --port 8000`, and verify live camera + upload predictions.
