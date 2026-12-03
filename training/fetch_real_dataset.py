"""
Fetch real Creative Commons dessert/prep photographs from the Wikimedia Commons API
and split them into dataset/{train,val,test}/<item>/<stage>/<condition>/.

Usage:
  python3 training/fetch_real_dataset.py
"""

import json
import random
import urllib.parse
import urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent / "dataset"
USER_AGENT = "WhatIsWrongWithMyCookie/1.0 (https://github.com/anushkayerpude/What-is-wrong-with-my-cookie)"

# Search queries mapped to (item, stage, condition)
QUERIES = [
    ("cookies", "batter", "ideal", "chocolate chip cookie dough bowl", 25),
    ("cookies", "finished", "ideal", "chocolate chip cookies", 30),
    ("cookies", "finished", "burnt_edges", "burnt cookies", 15),
    ("brownies", "batter", "ideal", "chocolate brownie batter", 20),
    ("brownies", "finished", "ideal", "chocolate brownies", 30),
    ("matcha_latte", "mixing", "ideal", "whisking matcha tea bowl", 20),
    ("matcha_latte", "finished", "ideal", "iced matcha latte", 25),
]


def search_commons(query: str, limit: int = 25) -> list[str]:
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


def download_and_save(url: str, out_path: Path) -> bool:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        with urllib.request.urlopen(req, timeout=15) as resp:
            raw = resp.read()
        img = Image.open(BytesIO(raw)).convert("RGB")
        img.thumbnail((512, 512))
        img.save(out_path, "JPEG", quality=90)
        return True
    except Exception:
        return False


def main() -> None:
    random.seed(42)
    total_saved = 0

    for item, stage, cond, query, limit in QUERIES:
        print(f"Searching Wikimedia Commons: '{query}' -> {item}/{stage}/{cond}")
        urls = search_commons(query, limit=limit)
        random.shuffle(urls)

        n = len(urls)
        if n == 0:
            print("  No results found.")
            continue

        n_train = max(1, int(n * 0.7))
        n_val = max(0, int(n * 0.15))

        for idx, url in enumerate(urls):
            if idx < n_train:
                split = "train"
            elif idx < n_train + n_val:
                split = "val"
            else:
                split = "test"

            out_dir = ROOT / split / item / stage / cond
            out_dir.mkdir(parents=True, exist_ok=True)
            out_path = out_dir / f"{item}_{stage}_{cond}_{idx + 1:03d}.jpg"
            if download_and_save(url, out_path):
                total_saved += 1

    print(f"Done. Downloaded {total_saved} real photographs into dataset/.")


if __name__ == "__main__":
    main()
