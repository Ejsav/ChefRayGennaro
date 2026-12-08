#!/usr/bin/env python3
"""Import the five Ray master archives from a local or Google Drive synced folder.

Usage from the repository root:
  python docs/ray-master/06_MEDIA_TOOLS/import_master_archives.py "G:/My Drive/Chef Ray Gennaro Master"

This creates assets/master/ with the original relative paths and bytes.
It does not commit, push, publish, or alter any existing website assets.
Review rights and guest consent before adding media to a public repository.
"""
import argparse
import hashlib
from pathlib import Path, PurePosixPath
from zipfile import ZipFile

def digest(data):
    return hashlib.sha256(data).digest()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Folder containing Ray_Master_Part_01.zip through 05.zip")
    parser.add_argument("--destination", type=Path, default=Path("assets/master"))
    args = parser.parse_args()
    archives = [args.source / f"Ray_Master_Part_{i:02d}.zip" for i in range(1, 6)]
    missing = [str(p) for p in archives if not p.is_file()]
    if missing:
        raise SystemExit("Missing archives: " + ", ".join(missing))
    dest = args.destination.resolve()
    seen = {}
    # Validate every archive and path before extracting.
    for archive in archives:
        with ZipFile(archive) as z:
            bad = z.testzip()
            if bad:
                raise SystemExit(f"Corrupt member: {archive}: {bad}")
            for member in z.infolist():
                if member.is_dir():
                    continue
                p = PurePosixPath(member.filename)
                if p.is_absolute() or ".." in p.parts or not p.parts or p.parts[0] != "Chef_Ray_Gennaro_Master" or any("\\" in part or ":" in part for part in p.parts):
                    raise SystemExit(f"Unexpected archive path: {member.filename}")
                rel = Path(*p.parts[1:])
                target = (dest / rel).resolve()
                if not target.is_relative_to(dest):
                    raise SystemExit(f"Unsafe target: {target}")
                value = digest(z.read(member))
                if rel in seen and seen[rel] != value:
                    raise SystemExit(f"Conflicting archive entries: {rel}")
                seen[rel] = value
                if target.exists() and (not target.is_file() or digest(target.read_bytes()) != value):
                    raise SystemExit(f"Existing different file: {target}")
    if len(seen) != 508:
        raise SystemExit(f"Expected 508 unique files, got {len(seen)}")
    for archive in archives:
        with ZipFile(archive) as z:
            for member in z.infolist():
                if member.is_dir():
                    continue
                rel = Path(*PurePosixPath(member.filename).parts[1:])
                target = dest / rel
                if not target.exists():
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_bytes(z.read(member))
    for rel, value in seen.items():
        if digest((dest / rel).read_bytes()) != value:
            raise SystemExit(f"Verification failed: {rel}")
    print(f"Verified {len(seen)} files in {dest}")
    print("No files committed or pushed. Review before publishing.")

if __name__ == "__main__":
    main()
