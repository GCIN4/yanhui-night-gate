"""Check the public and offline family portraits, then make one lineage contact sheet."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile

from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1]
import json
metadata = root / 'release-assets.json'
assets = root / json.loads(metadata.read_text())['asset_base'] if metadata.exists() else root
out = root / 'output'
public = out / 'public'
cast = 'shen lu he du pei xu yan bo wen qiu rong luo ji mei shao'.split()
stages = 'baby toddler school teen adult'.split()
errors = []
updated = set()
expected = set()
with ZipFile(out / '雁回朝-轻松试玩.zip') as archive:
    for person in cast:
        for variant in 'abcd':
            family = Path(person) / variant
            replacement = assets / 'assets/kin5' / family
            complete = all((replacement / (stage + '.webp')).is_file() for stage in stages)
            if complete:
                updated.add(family)
            source = replacement if complete else assets / 'assets/family' / family
            for stage in stages:
                name = stage + '.webp'
                rel = Path('assets/family') / family / name
                expected.add(rel.as_posix())
                digest = sha256((source / name).read_bytes()).digest()
                try:
                    if sha256((public / rel).read_bytes()).digest() != digest:
                        errors.append(f'{rel} wrong public image')
                    if sha256(archive.read(rel.as_posix())).digest() != digest:
                        errors.append(f'{rel} wrong zip image')
                    with Image.open(public / rel) as img:
                        img.load()
                        if (img.size != (608, 912) or img.mode != 'RGBA'
                                or img.getextrema()[3] != (0, 255)):
                            errors.append(f'{rel} invalid size or alpha')
                except (OSError, KeyError) as err:
                    errors.append(str(err))
    assert len(expected) == 300
    assert {n for n in archive.namelist() if n.startswith('assets/family/') and n.count('/') == 4} == expected
    assert {p.relative_to(public).as_posix() for p in (public / 'assets/family').glob('*/*/*.webp')} == expected
if errors:
    raise SystemExit(f'FAIL {len(errors)} portrait checks\n' + '\n'.join(errors[:8]))

# Each column runs from the parent to the grown child. Pair the two younger ages
# in each middle row, leaving more room for comparing the two adult faces.
w, h = 190, 190
sheet = Image.new('RGB', (w * len(cast), h * 4), '#17262b')
draw = ImageDraw.Draw(sheet)
font = ImageFont.load_default(size=16)
for col, person in enumerate(cast):
    for row, group in enumerate([['parent'], stages[:2], stages[2:4], stages[4:]]):
        size = w // len(group)
        for i, stage in enumerate(group):
            x, y = col * w + i * size, row * h
            draw.rectangle((x, y, x+size-2, y+h-2), fill=('#29373b', '#3d4949')[(row+col)%2])
            image = (public / 'assets/distinct' / f'{person}.webp' if row == 0
                     else public / 'assets/family' / person / 'a' / f'{stage}.webp')
            with Image.open(image) as img:
                img.thumbnail((size-2, h-25), Image.Resampling.LANCZOS)
                sheet.paste(img, (x+(size-img.width)//2, y+h-25-img.height), img)
            label = person if row == 0 else stage
            draw.text((x+size//2, y+h-13), label, font=font, anchor='mm', fill='#f3ddaa')
sheet.save(out / 'kin5.jpg', quality=95, subsampling=0)
print(f'PASS public + zip 300 portraits, kin5 {len(updated)*5}, family {300-len(updated)*5}, {out / "kin5.jpg"}')
