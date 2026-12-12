"""Record revisions and SHA-256 fingerprints of the MP4s in a course."""

import argparse
import hashlib
import json
from pathlib import Path
from tempfile import NamedTemporaryFile


ROOT = Path(__file__).resolve().parent.parent
ASSIGNMENT = "window.ocwVideoVersions = "


def manifest_for(course, existing):
    versions = {}
    for video in sorted(course.rglob("*.mp4")):
        filename = video.relative_to(course).as_posix()
        with video.open("rb") as stream:
            digest = hashlib.file_digest(stream, "sha256").hexdigest()
        previous = existing.get(filename)
        if previous and digest == previous["sha256"]:
            versions[filename] = previous
        else:
            revision = previous["version"] + 1 if previous else 1
            versions[filename] = {"version": revision, "sha256": digest}
    return versions


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("course", help="Top-level course directory, such as me3345")
    parser.add_argument("--check", action="store_true", help="Check the manifest without changing it")
    args = parser.parse_args()

    course = ROOT / args.course
    if course.resolve().parent != ROOT or not (course / "index.html").is_file():
        parser.error("Choose a top-level course directory containing index.html.")

    manifest = course / "video-versions.js"
    original = manifest.read_text() if manifest.exists() else ""
    if original and not original.startswith(ASSIGNMENT):
        parser.error("The existing video-versions.js is not a generated manifest.")
    existing = json.loads(original.removeprefix(ASSIGNMENT).strip().removesuffix(";")) if original else {}
    versions = manifest_for(course, existing)
    if not versions:
        parser.error("No MP4s were found in the course directory.")

    expected = ASSIGNMENT + json.dumps(versions, ensure_ascii=False, indent=2) + ";\n"
    if original == expected:
        print(f"{course.name}: {len(versions)} video versions verified")
    elif args.check:
        parser.exit(1, f"{course.name}: video versions need to be regenerated\n")
    else:
        with NamedTemporaryFile(dir=course, mode="w", encoding="utf-8", delete=False) as output:
            output.write(expected)
        Path(output.name).replace(manifest)
        print(f"{course.name}: recorded {len(versions)} video versions")


if __name__ == "__main__":
    main()
