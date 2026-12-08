#!/usr/bin/env python3
"""Regenerate checksum manifest for every media file under master/02_MEDIA.
Run: python 06_MEDIA_TOOLS/update_media_index.py
Does NOT delete, replace, compress, edit or publish any original media.
"""
from pathlib import Path
import hashlib,csv,os
B=Path(__file__).resolve().parents[1]
M=B/'02_MEDIA'
EXT={'.jpg','.jpeg','.png','.webp','.avif','.gif','.mp4','.mov','.m4v','.heic','.tif','.tiff'}
files=sorted(p for p in M.rglob('*') if p.is_file() and p.suffix.lower() in EXT)
out=M/'ALL_FILES_BY_PATH.csv'
with out.open('w',newline='',encoding='utf-8') as f:
  w=csv.writer(f);w.writerow(['relative_path','filename','media_type','bytes','sha256'])
  for p in files:
    h=hashlib.sha256()
    with p.open('rb') as fh:
      for chunk in iter(lambda:fh.read(1024*1024),b''):h.update(chunk)
    kind='video' if p.suffix.lower() in {'.mp4','.mov','.m4v'} else 'image'
    w.writerow([str(p.relative_to(B)),p.name,kind,p.stat().st_size,h.hexdigest()])
print(f'Indexed {len(files)} image/video files in {out}. Originals were not modified.')