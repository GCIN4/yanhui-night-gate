"""Stage the next immutable easy/vN/ in the preview checkout. No commit or push."""
import argparse
import hashlib
from pathlib import Path
import re
import shutil
import tempfile

def snapshot(src, easy):
    versions = sorted(int(p.name[1:]) for p in easy.iterdir() if re.fullmatch(r'v[1-9]\d*', p.name) and p.is_dir())
    if not versions or versions != list(range(1, versions[-1]+1)):
        raise ValueError('Check existing archive sequence before release')
    n = versions[-1] + 1
    target = easy / f'v{n}'
    if target.exists() or target.is_symlink():
        raise FileExistsError(target)
    if any(p.is_symlink() or re.fullmatch(r'v\d+', p.name) for p in src.rglob('*')):
        raise ValueError('Unexpected link or nested release')
    if not (src/'assets').is_dir() or not (src/'index.html').is_file():
        raise ValueError('Missing build')
    def manifest(folder):
        result = {}
        for p in folder.rglob('*'):
            if not p.is_file():
                continue
            data = p.read_bytes()
            name = p.relative_to(folder).as_posix()
            if name == 'index.html':
                data = re.sub(rb'[a-f0-9]{10}-game.js', b'game.js', data)
            if name=='phone.html' or re.fullmatch(r'[a-f0-9]{10}-game\.js', name):
                if name!='phone.html': name='game.js'
                data = re.sub(rb'yanhui-easy-archive-v\d+-', b'yanhui-easy-', data)
            result[name] = hashlib.sha256(data).digest()
        return result
    raw = manifest(src)
    if raw == manifest(easy/f'v{n-1}'):
        raise ValueError('Current build already archived')
    with tempfile.TemporaryDirectory(dir=easy) as temp:
        stage = Path(temp)/target.name
        shutil.copytree(src,stage)
        script, = stage.glob('*-game.js')
        data = script.read_bytes()
        if b'yanhui-easy-rebuild-' not in data or b'yanhui-easy-archive-' in data:
            raise ValueError('Check storage keys before archiving')
        data = data.replace(b'yanhui-easy-', f'yanhui-easy-archive-v{n}-'.encode())
        new_name = hashlib.sha256(data).hexdigest()[:10]+'-game.js'
        index = stage/'index.html'
        if index.read_bytes().count(script.name.encode()) != 1:
            raise ValueError('Check script reference')
        index.write_bytes(index.read_bytes().replace(script.name.encode(),new_name.encode()))
        phone=stage/'phone.html'
        if phone.exists():
            if phone.read_bytes().count(script.read_bytes())!=1:
                raise ValueError('Phone version does not match main game')
            phone.write_bytes(phone.read_bytes().replace(script.read_bytes(),data))
        script.unlink()
        (stage/new_name).write_bytes(data)
        if manifest(stage) != raw:
            raise ValueError('Archive verification failed')
        stage.rename(target)
    return target

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--site',type=Path,default=Path.home()/'.local/share/yanhui-preview/site')
    parser.add_argument('--src',type=Path,default=Path(__file__).resolve().parent/'output/public')
    args = parser.parse_args()
    print(snapshot(args.src,args.site/'easy'))
