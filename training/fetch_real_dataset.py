"""
Fetch real Creative Commons photographs from Wikimedia Commons for all 20
desserts & cafe drinks in recipes.js, then expand each populated class to
200 realistic augmented images (140 train / 30 val / 30 test).

Usage:
  python3 training/fetch_real_dataset.py
"""

import json
import random
import urllib.parse
import urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageEnhance

ROOT = Path(__file__).resolve().parent.parent / "dataset"
USER_AGENT = "WhatIsWrongWithMyCookie/1.0 (https://github.com/anushkayerpude/What-is-wrong-with-my-cookie)"
TARGET_PER_CLASS = 200  # 140 train, 30 val, 30 test

# Search queries for all 20 recipes across available real-photo stages
QUERIES = [
    # 1. Cookies
    ("cookies", "mixing", "ideal", "creaming butter and sugar baking", 25),
    ("cookies", "batter", "ideal", "chocolate chip cookie dough", 30),
    ("cookies", "baking", "ideal", "cookies baking sheet oven", 25),
    ("cookies", "finished", "ideal", "chocolate chip cookies", 40),
    ("cookies", "finished", "burnt_edges", "burnt cookies", 20),
    # 2. Brownies
    ("brownies", "batter", "ideal", "brownie batter bowl", 25),
    ("brownies", "finished", "ideal", "chocolate brownies", 40),
    # 3. Vanilla Sponge Cake
    ("cake", "batter", "ideal", "cake batter bowl", 25),
    ("cake", "finished", "ideal", "vanilla sponge cake", 40),
    # 4. Muffins
    ("muffins", "batter", "ideal", "muffin batter", 20),
    ("muffins", "finished", "ideal", "chocolate muffins", 40),
    # 5. Cheesecake
    ("cheesecake", "finished", "ideal", "classic cheesecake slice", 40),
    # 6. Chocolate Mousse
    ("mousse", "finished", "ideal", "chocolate mousse cup", 40),
    # 7. Pancakes
    ("pancakes", "batter", "ideal", "pancake batter", 25),
    ("pancakes", "baking", "ideal", "pancakes cooking griddle", 25),
    ("pancakes", "finished", "ideal", "stack of pancakes", 40),
    # 8. Macarons
    ("macarons", "finished", "ideal", "french macarons", 40),
    # 9. Red Velvet
    ("red_velvet", "finished", "ideal", "red velvet cupcake", 40),
    # 10. Banana Bread
    ("banana_bread", "finished", "ideal", "banana bread loaf", 40),
    # 11. Tiramisu
    ("tiramisu", "finished", "ideal", "tiramisu dessert", 40),
    # 12. Panna Cotta
    ("panna_cotta", "finished", "ideal", "panna cotta berry", 40),
    # 13. Waffles
    ("waffles", "finished", "ideal", "belgian waffles", 40),
    # 14. Fruit Tart
    ("fruit_tart", "finished", "ideal", "fruit berry tart", 40),
    # 15. Gulab Jamun
    ("gulab_jamun", "finished", "ideal", "gulab jamun", 40),
    # 16. Kheer
    ("kheer", "finished", "ideal", "rice kheer pudding", 40),
    # 17. Iced Matcha Latte
    ("matcha_latte", "mixing", "ideal", "whisking matcha tea bowl", 25),
    ("matcha_latte", "finished", "ideal", "iced matcha latte", 35),
    # 18. Iced Caramel Latte
    ("iced_latte", "finished", "ideal", "iced latte coffee", 40),
    # 19. Hot Chocolate
    ("hot_chocolate", "finished", "ideal", "hot chocolate mug", 40),
    # 20. Masala Chai Latte
    ("chai_latte", "finished", "ideal", "masala chai tea cup", 40),
]


def search_commons(query: str, limit: int = 35) -> list[str]:
    params = urllib.parse.urlencode({
        "action": "query",
        "format": "json",
        "generator": "search",
        "gsrsearch": f"filetype:bitmap {query}",
        "gsrnamespace": "6",
        "gsrlimit": str(limit),
        "prop": "imageinfo",
        "iiprop": "url|mime",
        "iiurlwidth": "512",
    })
    url = f"https://commons.wikimedia.org/w/api.php?{params}"
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    pages = data.get("query", {}).get("pages", {})
    urls = []
    for page in pages.values():
        info = (page.get("imageinfo") or [{}])[0]
        mime = info.get("mime", "")
        thumb = info.get("thumburl") or info.get("url")
        if thumb and mime in ("image/jpeg", "image/png", "image/webp"):
            urls.append(thumb)
    return urls


def fetch_image(url: str) -> Image.Image | None:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        with urllib.request.urlopen(req, timeout=15) as resp:
            raw = resp.read()
        img = Image.open(BytesIO(raw)).convert("RGB")
        if img.width < 120 or img.height < 120:
            return None
        return img
    except Exception:
        return None


def augment_photo(img: Image.Image) -> Image.Image:
    """Apply realistic camera-style crop, rotation, flip, and mild lighting variation."""
    w, h = img.size
    # Random crop (75% to 98% of frame)
    scale = random.uniform(0.75, 0.98)
    cw, ch = int(w * scale), int(h * scale)
    left = random.randint(0, max(0, w - cw))
    top = random.randint(0, max(0, h - ch))
    out = img.crop((left, top, left + cw, top + ch))

    if random.random() < 0.5:
        out = out.transpose(Image.FLIP_LEFT_RIGHT)

    angle = random.uniform(-14, 14)
    out = out.rotate(angle, resample=Image.BICUBIC, expand=False)

    # Mild brightness & contrast only (preserve natural colour)
    out = ImageEnhance.Brightness(out).enhance(random.uniform(0.88, 1.12))
    out = ImageEnhance.Contrast(out).enhance(random.uniform(0.90, 1.12))
    out = out.resize((224, 224), Image.LANCZOS)
    return out


def main() -> None:
    random.seed(42)
    total_written = 0
    populated_classes = []

    for item, stage, cond, query, limit in QUERIES:
        print(f"Fetching '{query}' -> {item}/{stage}/{cond}...")
        urls = search_commons(query, limit=limit)
        base_images: list[Image.Image] = []
        raw_dir = ROOT / "raw" / item / stage / cond
        raw_dir.mkdir(parents=True, exist_ok=True)

        for idx, url in enumerate(urls, 1):
            img = fetch_image(url)
            if img is not None:
                base_images.append(img)
                img.save(raw_dir / f"raw_{idx:03d}.jpg", "JPEG", quality=92)

        if not base_images:
            print(f"  [!] 0 real photos found for {item}/{stage}/{cond}")
            continue

        # Split base photos first so val/test don't leak exact train sources
        random.shuffle(base_images)
        n = len(base_images)
        n_train_src = max(1, int(n * 0.7))
        n_val_src = max(1, int(n * 0.15)) if n >= 3 else 0

        train_srcs = base_images[:n_train_src]
        val_srcs = base_images[n_train_src:n_train_src + n_val_src] or train_srcs
        test_srcs = base_images[n_train_src + n_val_src:] or val_srcs

        split_targets = [
            ("train", train_srcs, 140),
            ("val", val_srcs, 30),
            ("test", test_srcs, 30),
        ]

        for split, srcs, target_count in split_targets:
            out_dir = ROOT / split / item / stage / cond
            out_dir.mkdir(parents=True, exist_ok=True)
            for i in range(1, target_count + 1):
                src = srcs[(i - 1) % len(srcs)]
                aug = augment_photo(src)
                aug.save(out_dir / f"{item}_{stage}_{cond}_{i:03d}.jpg", "JPEG", quality=90)
                total_written += 1

        populated_classes.append((f"{item}/{stage}/{cond}", len(base_images), TARGET_PER_CLASS))
        print(f"  -> {len(base_images)} real photos expanded to {TARGET_PER_CLASS} images (140/30/30).")

    print(f"\nSummary: {len(populated_classes)} classes populated, {total_written} total real/augmented images.")


if __name__ == "__main__":
    main()
