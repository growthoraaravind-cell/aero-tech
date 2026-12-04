#!/usr/bin/env python3
"""Regenerates src/data/imageManifest.ts from public/images/**/*.webp (needs Pillow: pip install pillow).
Run from the project root:  python3 scripts/gen-manifest.py"""
from PIL import Image
import glob, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'images'))
lines = ['// AUTO-GENERATED (image dimensions for CLS-free <img>). Regenerate if you replace images: see README.',
         'export const MANIFEST: Record<string, readonly [number, number]> = {']
for f in sorted(glob.glob('**/*.webp', recursive=True)):
    im = Image.open(f)
    lines.append(f"  '{f[:-5]}': [{im.width}, {im.height}],")
lines.append('};\n')
open('../../src/data/imageManifest.ts', 'w').write('\n'.join(lines))
print('manifest written')
