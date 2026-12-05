from pathlib import Path
from PIL import Image, ImageOps

BASE_DIR = Path(__file__).resolve().parent
OUTPUT_DIR = BASE_DIR / "output"
MAX_LONG_SIDE = 3000
SKIP_FILES = {"missing.jpg"}


def resize_image_to_output(
    path: Path,
    output_dir: Path = OUTPUT_DIR,
    max_long_side: int = MAX_LONG_SIDE,
) -> bool:
    """Downsize an image to max_long_side on the long side into output_dir if not already present."""
    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / path.name
    if output_path.exists():
        return False

    with Image.open(path) as img:
        img = ImageOps.exif_transpose(img)
        width, height = img.size
        long_side = max(width, height)

        if long_side > max_long_side:
            scale = max_long_side / long_side
            new_size = (round(width * scale), round(height * scale))
            img = img.resize(new_size, Image.Resampling.LANCZOS)
        else:
            new_size = (width, height)

        img.save(output_path, "JPEG", quality=85, optimize=True)
        print(f"Resized {path.name}: {width}x{height} -> {new_size[0]}x{new_size[1]}")
        return True


def main() -> None:
    resized = 0
    for path in sorted(BASE_DIR.iterdir()):
        if not path.is_file() or path.suffix.lower() not in {".jpg", ".jpeg"}:
            continue
        if path.name in SKIP_FILES:
            continue
        if resize_image_to_output(path):
            resized += 1

    print(f"Done! Resized {resized} new image(s).")


if __name__ == "__main__":
    main()
