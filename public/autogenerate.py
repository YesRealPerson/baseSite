import json
import sys
from pathlib import Path
from PIL import ExifTags, Image

BASE_DIR = Path(__file__).resolve().parent
if str(BASE_DIR) not in sys.path:
    sys.path.insert(0, str(BASE_DIR))

from resize import OUTPUT_DIR, SKIP_FILES, resize_image_to_output  # noqa: E402

GALLERY_JSON = BASE_DIR.parent / "src" / "components" / "gallery.json"

EXIF_FIELDS = [
    (272, "Camera", None),
    (37386, "Focal Length", lambda v: f"{int(v)}mm"),
    (33434, "Shutter Speed", lambda v: f"1/{round(1 / v)}" if v < 1 else str(v)),
    (33437, "F-Stop", lambda v: f"f{v}"),
    (42036, "Lens", None),
]


def extract_details(image_path: Path) -> list[list[str]]:
    with Image.open(image_path) as img:
        exif = img.getexif()
        details: list[list[str]] = []
        if exif:
            tags = {**dict(exif), **dict(exif.get_ifd(ExifTags.IFD.Exif))}
            for tag_id, label, formatter in EXIF_FIELDS:
                if tag_id in tags:
                    val = tags[tag_id]
                    details.append([label, formatter(val) if formatter else str(val)])
        if not details:
            details.append(["", "Missing Metadata"])
        return details


def main() -> None:
    if GALLERY_JSON.exists():
        gallery = json.loads(GALLERY_JSON.read_text(encoding="utf-8"))
    else:
        gallery = []

    existing_srcs = {entry.get("src") for entry in gallery}
    added = 0
    resized = 0

    for path in sorted(BASE_DIR.iterdir()):
        if not path.is_file() or path.suffix.lower() not in {".jpg", ".jpeg"}:
            continue
        if path.name in SKIP_FILES:
            continue

        if resize_image_to_output(path, OUTPUT_DIR):
            resized += 1

        src = f"/output/{path.name}"
        if src in existing_srcs:
            continue

        gallery.append({
            "src": src,
            "alt": "TODO",
            "details": extract_details(path),
        })
        existing_srcs.add(src)
        added += 1
        print(f"Added {src}")

    GALLERY_JSON.write_text(json.dumps(gallery, indent=2) + "\n", encoding="utf-8")
    print(f"Done! Resized {resized} image(s), added {added} new entries ({len(gallery)} total).")


if __name__ == "__main__":
    main()
