"""
Generate a starter synthetic dataset (train/val/test) for MVP classes:
  - cookies / batter / {ideal, dry_crumbly, too_runny}
  - brownies / batter / {ideal, dry_crumbly, too_runny}
  - matcha_latte / mixing / {ideal, mistake}

Each 224x224 JPEG simulates a top-down bowl view with distinct colour,
texture, and consistency cues so training/train.py can run end-to-end
before real kitchen photos are collected.
"""

import os
import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent / "dataset"
SIZE = 224

SPLITS = {
    "train": 50,
    "val": 10,
    "test": 10,
}


def clamp(v: int) -> int:
    return max(0, min(255, int(v)))


def jitter_color(rgb: tuple[int, int, int], delta: int = 14) -> tuple[int, int, int]:
    return tuple(clamp(c + random.randint(-delta, delta)) for c in rgb)


def draw_bowl_backdrop(img: Image.Image) -> None:
    draw = ImageDraw.Draw(img)
    bg = jitter_color((215, 200, 180), 22)
    draw.rectangle([0, 0, SIZE, SIZE], fill=bg)
    # Bowl rim
    rim_color = jitter_color((242, 240, 235), 12)
    margin = random.randint(10, 22)
    draw.ellipse([margin, margin, SIZE - margin, SIZE - margin], fill=rim_color, outline=(165, 155, 145), width=3)


def generate_image(item: str, stage: str, condition: str) -> Image.Image:
    img = Image.new("RGB", (SIZE, SIZE))
    draw_bowl_backdrop(img)
    draw = ImageDraw.Draw(img)
    pad = random.randint(24, 34)

    if item == "cookies" and condition == "ideal":
        base = jitter_color((206, 162, 108), 12)
        draw.ellipse([pad, pad, SIZE - pad, SIZE - pad], fill=base)
        # Soft dough folds + chocolate chips
        for _ in range(18):
            x, y = random.randint(pad + 18, SIZE - pad - 18), random.randint(pad + 18, SIZE - pad - 18)
            r = random.randint(5, 9)
            draw.ellipse([x - r, y - r, x + r, y + r], fill=jitter_color((58, 32, 18), 8))
        img = img.filter(ImageFilter.GaussianBlur(radius=0.8))

    elif item == "cookies" and condition == "dry_crumbly":
        # Pale sandy bowl interior + fragmented dry crumbs
        draw.ellipse([pad, pad, SIZE - pad, SIZE - pad], fill=jitter_color((238, 228, 210), 10))
        for _ in range(140):
            x, y = random.randint(pad + 12, SIZE - pad - 12), random.randint(pad + 12, SIZE - pad - 12)
            r = random.randint(3, 10)
            crumb = jitter_color((224, 202, 168), 16)
            draw.ellipse([x - r, y - r, x + r, y + r], fill=crumb)
        for _ in range(10):
            x, y = random.randint(pad + 20, SIZE - pad - 20), random.randint(pad + 20, SIZE - pad - 20)
            r = random.randint(4, 7)
            draw.ellipse([x - r, y - r, x + r, y + r], fill=(64, 38, 22))

    elif item == "cookies" and condition == "too_runny":
        base = jitter_color((182, 134, 78), 12)
        draw.ellipse([pad - 6, pad - 6, SIZE - pad + 6, SIZE - pad + 6], fill=base)
        # Wet glossy highlights
        for _ in range(12):
            x, y = random.randint(pad + 20, SIZE - pad - 20), random.randint(pad + 20, SIZE - pad - 20)
            rx, ry = random.randint(8, 22), random.randint(3, 7)
            draw.ellipse([x - rx, y - ry, x + rx, y + ry], fill=jitter_color((245, 226, 196), 10))
        img = img.filter(ImageFilter.GaussianBlur(radius=1.2))

    elif item == "brownies" and condition == "ideal":
        base = jitter_color((66, 34, 20), 10)
        draw.ellipse([pad, pad, SIZE - pad, SIZE - pad], fill=base)
        # Glossy fudge ribbons
        for _ in range(14):
            x, y = random.randint(pad + 18, SIZE - pad - 28), random.randint(pad + 18, SIZE - pad - 28)
            draw.arc([x, y, x + 36, y + 22], 0, 180, fill=jitter_color((118, 72, 48), 12), width=3)
        img = img.filter(ImageFilter.GaussianBlur(radius=0.8))

    elif item == "brownies" and condition == "dry_crumbly":
        draw.ellipse([pad, pad, SIZE - pad, SIZE - pad], fill=jitter_color((128, 92, 68), 12))
        for _ in range(130):
            x, y = random.randint(pad + 12, SIZE - pad - 12), random.randint(pad + 12, SIZE - pad - 12)
            r = random.randint(3, 9)
            draw.ellipse([x - r, y - r, x + r, y + r], fill=jitter_color((92, 56, 38), 14))

    elif item == "brownies" and condition == "too_runny":
        base = jitter_color((52, 26, 16), 8)
        draw.ellipse([pad - 6, pad - 6, SIZE - pad + 6, SIZE - pad + 6], fill=base)
        for _ in range(14):
            x, y = random.randint(pad + 20, SIZE - pad - 20), random.randint(pad + 20, SIZE - pad - 20)
            rx, ry = random.randint(10, 24), random.randint(3, 6)
            draw.ellipse([x - rx, y - ry, x + rx, y + ry], fill=(165, 132, 112))
        img = img.filter(ImageFilter.GaussianBlur(radius=1.3))

    elif item == "matcha_latte" and condition == "ideal":
        base = jitter_color((114, 168, 86), 10)
        draw.ellipse([pad, pad, SIZE - pad, SIZE - pad], fill=base)
        # Micro-foam crema swirl
        for _ in range(18):
            x, y = random.randint(pad + 20, SIZE - pad - 20), random.randint(pad + 20, SIZE - pad - 20)
            r = random.randint(4, 12)
            draw.ellipse([x - r, y - r, x + r, y + r], fill=jitter_color((156, 198, 124), 10))
        img = img.filter(ImageFilter.GaussianBlur(radius=1.0))

    else:
        # matcha_latte / mixing / mistake (clumpy & muddy olive)
        base = jitter_color((118, 124, 72), 12)
        draw.ellipse([pad, pad, SIZE - pad, SIZE - pad], fill=base)
        for _ in range(45):
            x, y = random.randint(pad + 15, SIZE - pad - 15), random.randint(pad + 15, SIZE - pad - 15)
            r = random.randint(2, 6)
            draw.ellipse([x - r, y - r, x + r, y + r], fill=jitter_color((46, 62, 26), 10))

    return img


def main() -> None:
    random.seed(42)
    targets = [
        ("cookies", "batter", ["ideal", "dry_crumbly", "too_runny"]),
        ("brownies", "batter", ["ideal", "dry_crumbly", "too_runny"]),
        ("matcha_latte", "mixing", ["ideal", "mistake"]),
    ]

    total = 0
    for split, count in SPLITS.items():
        for item, stage, conditions in targets:
            for cond in conditions:
                out_dir = ROOT / split / item / stage / cond
                out_dir.mkdir(parents=True, exist_ok=True)
                for i in range(1, count + 1):
                    img = generate_image(item, stage, cond)
                    img.save(out_dir / f"{item}_{stage}_{cond}_{i:03d}.jpg", quality=90)
                    total += 1

    print(f"Generated {total} starter dataset images across train/val/test.")


if __name__ == "__main__":
    main()
