#!/usr/bin/env python3
"""Sync root source assets (including grades/) to dist/ (with --sync) and build GitHub Pages _site/ copy."""
from pathlib import Path
import re
import shutil
import sys

BASE = '/matematikos/'
ROOT = Path('.')
SOURCE = Path('dist')
DEST = Path('_site')
ASSET_EXTS = {'.html', '.js', '.css', '.svg', '.png', '.webmanifest'}
REWRITE_EXTS = {'.html', '.js', '.css'}
ASSET_DIRS = ('grades',)
ASSET_PATTERN = re.compile(
    r'''(?P<quote>["'`])/(?P<name>[a-zA-Z0-9][a-zA-Z0-9._/-]*\.(?:html|js|css|svg|png|webmanifest))(?=[?"'`#])'''
)


def collect_source_assets(base_dir: Path) -> dict[str, Path]:
    assets: dict[str, Path] = {}
    for p in base_dir.iterdir():
        if p.is_file() and p.suffix in ASSET_EXTS:
            assets[p.name] = p
    for subdir_name in ASSET_DIRS:
        subdir = base_dir / subdir_name
        if subdir.is_dir():
            for p in subdir.rglob('*'):
                if p.is_file() and p.suffix in ASSET_EXTS:
                    rel = p.relative_to(base_dir).as_posix()
                    assets[rel] = p
    return assets


def sync_root_to_dist() -> int:
    SOURCE.mkdir(exist_ok=True)
    root_files = collect_source_assets(ROOT)
    existing_dist = collect_source_assets(SOURCE)
    for rel, path in existing_dist.items():
        if rel not in root_files:
            path.unlink()
    # Clean empty subdirectories in dist/
    for subdir_name in ASSET_DIRS:
        sd = SOURCE / subdir_name
        if sd.is_dir():
            for d in sorted([p for p in sd.rglob('*') if p.is_dir()], reverse=True):
                if not any(d.iterdir()):
                    d.rmdir()
            if not any(sd.iterdir()):
                sd.rmdir()
    for rel, src in sorted(root_files.items()):
        dst = SOURCE / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)
    return len(root_files)


def main() -> None:
    if '--sync' in sys.argv:
        synced = sync_root_to_dist()
        print(f'Synced {synced} source files from root -> dist/')

    if not (SOURCE / 'index.html').is_file():
        sys.exit('Missing dist/index.html')
    if DEST.exists():
        shutil.rmtree(DEST)
    shutil.copytree(SOURCE, DEST)
    source_assets = collect_source_assets(SOURCE)
    filenames = set(source_assets.keys())
    changed = 0
    for rel in sorted(filenames):
        file = DEST / rel
        if file.suffix not in REWRITE_EXTS:
            continue
        original = file.read_text(encoding='utf-8')

        def rewrite(match: re.Match) -> str:
            if match.group('name') in filenames:
                return match.group('quote') + BASE + match.group('name')
            return match.group(0)

        output = ASSET_PATTERN.sub(rewrite, original)
        output = output.replace('href="/"', f'href="{BASE}"')
        output = output.replace("location.replace('/')", f"location.replace('{BASE}')")
        output = output.replace("href='/'" , f"href='{BASE}'")
        if output != original:
            changed += 1
        file.write_text(output, encoding='utf-8')

    (DEST / '.nojekyll').write_text('', encoding='utf-8')
    problems = []
    for rel in sorted(filenames):
        file = DEST / rel
        if file.suffix not in REWRITE_EXTS:
            continue
        content = file.read_text(encoding='utf-8')
        if 'href="/"' in content or "location.replace('/')" in content:
            problems.append(f'{rel}: unconverted home navigation')
        for match in ASSET_PATTERN.finditer(content):
            if match.group('name') in filenames:
                problems.append(f'{rel}: root-local asset {match.group(0)}')
        for match in re.finditer(r'/matematikos/([a-zA-Z0-9._/-]+\.(?:html|js|css|svg|png|webmanifest))', content):
            if match.group(1) not in filenames:
                problems.append(f'{rel}: missing asset {match.group(1)}')
    if problems:
        sys.exit('\n'.join(problems))
    dest_file_count = sum(1 for p in DEST.rglob('*') if p.is_file())
    if dest_file_count != len(filenames) + 1:
        sys.exit(f'Unexpected published file count: {dest_file_count} vs {len(filenames) + 1}')
    print(f'GitHub Pages build OK: {len(filenames)} source files, {changed} rewritten files')


if __name__ == '__main__':
    main()
