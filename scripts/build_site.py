"""Package the public directory, preserving every URL relative to its root."""

from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public"
OUTPUT = ROOT / "_site"


def main():
    for path in SOURCE.rglob("*"):
        if path.is_symlink() or path.name.startswith("."):
            raise ValueError(f"Unexpected link or hidden file in public: {path}")
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    shutil.copytree(SOURCE, OUTPUT)
    (OUTPUT / ".nojekyll").touch()
    print(f"Packaged {len(list(OUTPUT.rglob('*.html')))} HTML pages in _site/")


if __name__ == "__main__":
    main()
