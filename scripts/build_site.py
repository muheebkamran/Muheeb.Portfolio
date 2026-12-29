"""Package only public website assets for GitHub Pages (no planning files)."""

from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "_site"
FILES = ("index.html", "style.css", "theme.css", "script.js", "favicon.svg", "robots.txt", "sitemap.xml")
DIRECTORIES = ("projects", "resume", "socials", "fonts")


def main():
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir()
    for name in FILES:
        shutil.copy2(ROOT / name, OUTPUT / name)
    for name in DIRECTORIES:
        shutil.copytree(ROOT / name, OUTPUT / name)
    (OUTPUT / "images").mkdir()
    for image in ("character.png", "coding.png", "seated.png", "warden.jpg", "construction.jpg"):
        shutil.copy2(ROOT / "images" / image, OUTPUT / "images" / image)
    (OUTPUT / ".nojekyll").touch()
    pages = list(OUTPUT.rglob("*.html"))
    print(f"Packaged {len(pages)} HTML pages in {OUTPUT.name}/")


if __name__ == "__main__":
    main()
