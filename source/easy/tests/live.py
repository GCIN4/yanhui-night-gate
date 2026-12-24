from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin
import subprocess
import sys

# Versioned archives have their own save namespace and JS hash.
root = Path(sys.argv[2]).resolve() if len(sys.argv)>2 else Path(__file__).resolve().parents[1] / 'output' / 'public'
if not (root / 'index.html').is_file():
    raise SystemExit('Missing verification root')
url = sys.argv[1]

def verify(file):
    name = file.relative_to(root).as_posix()
    if name == '.nojekyll':
        return
    raw = subprocess.check_output(['curl', '--retry','2', '--max-time','30','-fsSL',urljoin(url, '' if name=='index.html' else name)])
    if raw != file.read_bytes():
        raise ValueError(f'Unexpected bytes for {name}')
    return f'OK {name} {len(raw)}'

with ThreadPoolExecutor(max_workers=5) as pool:
    # Keep the log ordered and prevent concurrent workers interleaving output.
    for result in pool.map(verify, sorted(p for p in root.rglob('*') if p.is_file())):
        if result:
            print(result)
