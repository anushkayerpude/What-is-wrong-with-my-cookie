"""
Train a lightweight computer-vision classifier on dataset/train and dataset/val
using a pretrained timm backbone (mobilenetv3_large_100 by default) and export:
  - backend/models/dessert_cv.pt
  - backend/models/classes.json

Usage:
  python3 training/train.py --epochs 8 --batch-size 32
"""

import argparse
import json
from pathlib import Path
from PIL import Image
import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader
from torchvision import models, transforms

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "dataset"
MODEL_DIR = ROOT / "backend" / "models"


class DessertStageDataset(Dataset):
    """Loads images from dataset/<split>/<item>/<stage>/<condition>/*.jpg."""

    def __init__(self, split_dir: Path, class_to_idx: dict[str, int] | None = None, transform=None):
        self.samples: list[tuple[Path, int]] = []
        self.transform = transform

        discovered: list[tuple[Path, str]] = []
        valid_exts = {".jpg", ".jpeg", ".png", ".webp"}
        for img_path in sorted(split_dir.rglob("*")):
            if img_path.suffix.lower() not in valid_exts:
                continue
            # Expect relative path: <item>/<stage>/<condition>/<filename>.jpg
            rel = img_path.relative_to(split_dir)
            if len(rel.parts) < 4:
                continue
            label = f"{rel.parts[0]}/{rel.parts[1]}/{rel.parts[2]}"
            discovered.append((img_path, label))

        if class_to_idx is None:
            labels = sorted({lbl for _, lbl in discovered})
            self.class_to_idx = {lbl: idx for idx, lbl in enumerate(labels)}
        else:
            self.class_to_idx = class_to_idx

        for img_path, lbl in discovered:
            if lbl in self.class_to_idx:
                self.samples.append((img_path, self.class_to_idx[lbl]))

    def __len__(self) -> int:
        return len(self.samples)

    def __getitem__(self, idx: int):
        path, target = self.samples[idx]
        img = Image.open(path).convert("RGB")
        if self.transform:
            img = self.transform(img)
        return img, target


def get_device() -> torch.device:
    if torch.cuda.is_available():
        return torch.device("cuda")
    if hasattr(torch.backends, "mps") and torch.backends.mps.is_available():
        return torch.device("mps")
    return torch.device("cpu")


def evaluate(model: nn.Module, loader: DataLoader, criterion: nn.Module, device: torch.device) -> tuple[float, float]:
    model.eval()
    total_loss, correct, total = 0.0, 0, 0
    with torch.no_grad():
        for images, targets in loader:
            images, targets = images.to(device), targets.to(device)
            logits = model(images)
            loss = criterion(logits, targets)
            total_loss += loss.item() * images.size(0)
            preds = logits.argmax(dim=1)
            correct += (preds == targets).sum().item()
            total += images.size(0)
    return total_loss / max(1, total), correct / max(1, total)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--backbone", default="mobilenetv3_large_100")
    parser.add_argument("--epochs", type=int, default=8)
    parser.add_argument("--batch-size", type=int, default=32)
    parser.add_argument("--lr", type=float, default=3e-4)
    parser.add_argument("--auto-promote", action="store_true", help="Only replace dessert_cv.pt if val_acc >= current active val_acc")
    args = parser.parse_args()

    train_tf = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.RandomHorizontalFlip(),
        transforms.RandomRotation(12),
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
    ])
    val_tf = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
    ])

    train_ds = DessertStageDataset(DATA_DIR / "train", transform=train_tf)
    if len(train_ds) == 0:
        raise RuntimeError("No training images found in dataset/train/. Run training/fetch_real_dataset.py first.")

    val_ds = DessertStageDataset(DATA_DIR / "val", class_to_idx=train_ds.class_to_idx, transform=val_tf)
    num_classes = len(train_ds.class_to_idx)
    print(f"Found {len(train_ds)} train images, {len(val_ds)} val images across {num_classes} classes.")

    train_loader = DataLoader(train_ds, batch_size=args.batch_size, shuffle=True, num_workers=0)
    val_loader = DataLoader(val_ds, batch_size=args.batch_size, shuffle=False, num_workers=0)

    device = get_device()
    print(f"Training {args.backbone} on device: {device}")

    model = models.mobilenet_v3_large(weights=models.MobileNet_V3_Large_Weights.DEFAULT)
    model.classifier[-1] = nn.Linear(model.classifier[-1].in_features, num_classes)
    model = model.to(device)
    criterion = nn.CrossEntropyLoss()
    optimizer = torch.optim.AdamW(model.parameters(), lr=args.lr, weight_decay=1e-4)

    MODEL_DIR.mkdir(parents=True, exist_ok=True)
    idx_to_class = {str(idx): lbl for lbl, idx in train_ds.class_to_idx.items()}
    candidate_weights = MODEL_DIR / "dessert_cv_candidate.pt"
    candidate_classes = MODEL_DIR / "classes_candidate.json"
    candidate_classes.write_text(json.dumps(idx_to_class, indent=2))

    best_acc = 0.0
    for epoch in range(1, args.epochs + 1):
        model.train()
        running_loss = 0.0
        for images, targets in train_loader:
            images, targets = images.to(device), targets.to(device)
            optimizer.zero_grad()
            logits = model(images)
            loss = criterion(logits, targets)
            loss.backward()
            optimizer.step()
            running_loss += loss.item() * images.size(0)

        train_loss = running_loss / len(train_ds)
        val_loss, val_acc = evaluate(model, val_loader, criterion, device)
        print(f"Epoch {epoch:02d}/{args.epochs} | train_loss={train_loss:.4f} | val_loss={val_loss:.4f} | val_acc={val_acc:.2%}")

        if val_acc >= best_acc:
            best_acc = val_acc
            torch.save({
                "backbone": args.backbone,
                "num_classes": num_classes,
                "val_acc": best_acc,
                "state_dict": model.state_dict(),
            }, candidate_weights)

    metrics_path = MODEL_DIR / "metrics.json"
    prev_acc = 0.0
    if metrics_path.exists():
        try:
            prev_acc = float(json.loads(metrics_path.read_text()).get("val_acc", 0.0))
        except Exception:
            prev_acc = 0.0

    if args.auto_promote and (MODEL_DIR / "dessert_cv.pt").exists() and best_acc < prev_acc:
        print(f"Candidate val_acc={best_acc:.2%} < active val_acc={prev_acc:.2%}; keeping existing model.")
    else:
        candidate_weights.replace(MODEL_DIR / "dessert_cv.pt")
        candidate_classes.replace(MODEL_DIR / "classes.json")
        metrics_path.write_text(json.dumps({
            "val_acc": round(best_acc, 4),
            "num_classes": num_classes,
            "train_samples": len(train_ds),
            "val_samples": len(val_ds),
        }, indent=2))
        print(f"Promoted model (val_acc={best_acc:.2%}) to backend/models/dessert_cv.pt")


if __name__ == "__main__":
    main()
