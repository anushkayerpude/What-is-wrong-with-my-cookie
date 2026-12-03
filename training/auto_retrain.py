"""
Automatic retraining trigger for What Is Wrong With My Cookie?

Watches dataset/train/ for new images and automatically runs
training/train.py --auto-promote once at least `threshold` new images arrive.

Usage:
  .venv/bin/python training/auto_retrain.py --watch --threshold 10 --interval 30
  .venv/bin/python training/auto_retrain.py --once --threshold 10
"""

import argparse
import json
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TRAIN_DIR = ROOT / "dataset" / "train"
STATE_PATH = ROOT / "training" / "retrain_state.json"
TRAIN_SCRIPT = ROOT / "training" / "train.py"


def count_train_images() -> int:
    return sum(
        1
        for p in TRAIN_DIR.rglob("*")
        if p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}
    )


def load_state(current_count: int) -> dict:
    if STATE_PATH.exists():
        try:
            return json.loads(STATE_PATH.read_text())
        except Exception:
            pass
    return {"last_image_count": current_count, "last_trained_at": None}


def save_state(state: dict) -> None:
    STATE_PATH.write_text(json.dumps(state, indent=2))


def check_and_retrain(threshold: int, epochs: int) -> bool:
    current = count_train_images()
    state = load_state(current)
    last_count = int(state.get("last_image_count", current))
    new_images = max(0, current - last_count)

    print(f"[auto_retrain] train_images={current}, new_since_last={new_images}/{threshold}")
    if new_images < threshold:
        return False

    print("[auto_retrain] Threshold reached! Starting training/train.py --auto-promote...")
    proc = subprocess.run(
        [sys.executable, str(TRAIN_SCRIPT), "--epochs", str(epochs), "--auto-promote"],
        cwd=str(ROOT),
    )
    if proc.returncode == 0:
        save_state({
            "last_image_count": current,
            "last_trained_at": time.strftime("%Y-%m-%dT%H:%M:%S"),
        })
        print("[auto_retrain] Retraining complete.")
        return True

    print(f"[auto_retrain] Training exited with code {proc.returncode}.")
    return False


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--threshold", type=int, default=10, help="New images required to trigger retraining")
    parser.add_argument("--epochs", type=int, default=4)
    parser.add_argument("--interval", type=int, default=30, help="Poll interval in seconds for --watch")
    parser.add_argument("--watch", action="store_true", help="Continuously watch dataset/train/")
    parser.add_argument("--once", action="store_true", help="Check once and exit")
    args = parser.parse_args()

    if not STATE_PATH.exists():
        save_state({"last_image_count": count_train_images(), "last_trained_at": None})

    if args.watch and not args.once:
        print(f"Watching {TRAIN_DIR} every {args.interval}s (threshold={args.threshold})...")
        while True:
            check_and_retrain(args.threshold, args.epochs)
            time.sleep(args.interval)
    else:
        check_and_retrain(args.threshold, args.epochs)


if __name__ == "__main__":
    main()
