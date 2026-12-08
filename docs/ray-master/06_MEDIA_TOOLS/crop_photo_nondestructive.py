#!/usr/bin/env python3
"""Create a manual, non-destructive crop with a source/geometry sidecar.
Example: python 06_MEDIA_TOOLS/crop_photo_nondestructive.py --source 02_MEDIA/00_NEW_PHOTO_VIDEO_INBOX/2026-12-01/IMG_0001.jpg --xywh 20 220 1200 1600 --dest 02_MEDIA/09_Hero_And_Approved_Crops/hero_mobile_candidate.jpg
Do not crop out photographer credits or watermarks. Requires Pillow. Do not
run on media whose provenance or crop rights are unclear without approval.
"""
from pathlib import Path
from PIL import Image, ImageOps
import argparse,json,hashlib,datetime
B=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('--source',required=True);p.add_argument('--dest',required=True);p.add_argument('--xywh',type=int,nargs=4,required=True);p.add_argument('--note',default='');a=p.parse_args()
src=(B/a.source).resolve();dst=(B/a.dest).resolve()
if not src.is_file() or not src.is_relative_to(B) or not dst.is_relative_to(B): raise ValueError('Only valid paths inside the master folder are allowed')
if dst.exists() or dst.with_suffix(dst.suffix+'.json').exists():raise FileExistsError('Crop destination exists, use a new version name')
raw_hash=hashlib.sha256(src.read_bytes()).hexdigest()
with Image.open(src) as im:
  im=ImageOps.exif_transpose(im)
  x,y,w,h=a.xywh
  if x<0 or y<0 or w<=0 or h<=0 or x+w>im.width or y+h>im.height:raise ValueError(f'Invalid crop for {im.size}')
  out=im.crop((x,y,x+w,y+h))
  dst.parent.mkdir(parents=True,exist_ok=True)
  out.save(dst,quality=92) if dst.suffix.lower() in {'.jpg','.jpeg','.webp'} else out.save(dst)
  meta={'source':str(src.relative_to(B)),'original_sha256':raw_hash,'crop_xywh':[x,y,w,h],'original_dimensions':[im.width,im.height],'crop_dimensions':[w,h],'output':str(dst.relative_to(B)),'date_created':datetime.date.today().isoformat(),'note':a.note,'rights_cleared':False,'user_approved':False}
  dst.with_suffix(dst.suffix+'.json').write_text(json.dumps(meta,indent=2))
print(f'Created {dst} and provenance sidecar. Source untouched. Approval pending.')