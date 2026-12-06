"""Scan semua project Remotion lama -> daftar pose/ekspresi/komponen yang sudah dipakai (JSON ke stdout).
Pakai: python3 scripts/scan_used.py > data/used_scan.json"""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
SELF = Path(__file__).resolve().parents[1].name
projects = sorted(p for p in ROOT.glob('remotion*') if p.is_dir() and p.name != SELF)
pose_re = re.compile(r"^\s{1,6}'?([a-z][a-z0-9_]+)'?\s*:\s*(?:mk|mkF|mkC|fmk|cmk|\{)\s*\(?", re.M)
union_re = re.compile(r"type\s+(\w*Pose\w*)\s*=([^;]+);", re.S)
expr_re = re.compile(r"(?:const|let)\s+(\w*EXPR\w*)[^=]*=\s*\{(.*?)\n\};", re.S)
comp_re = re.compile(r"export\s+(?:const|function)\s+([A-Z]\w+)")
male, female, child, exprs, comps = set(), set(), set(), set(), {}
for p in projects:
    src = p / 'src'
    if not src.exists():
        continue
    names = set()
    for f in src.rglob('*.tsx'):
        if 'node_modules' in f.parts:
            continue
        t = f.read_text(errors='ignore')
        low = f.name.lower()
        bucket = female if 'female' in low else child if 'child' in low else male
        for m in union_re.finditer(t):
            for s in re.findall(r"'([a-z][a-z0-9_]+)'", m.group(2)):
                (female if 'F' in m.group(1)[:2] or 'female' in low else child if 'child' in low else bucket).add(s)
        for m in re.finditer(r"(?:POSES|FPOSES|CPOSES|\w+_POSES)\s*(?::[^=]*)?=\s*\{|Object\.assign\(\s*(?:POSES|FPOSES|CPOSES)\s*,\s*\{", t):
            seg = t[m.end(): m.end() + 60000]
            depth, i = 1, 0
            while i < len(seg) and depth:
                depth += {'{': 1, '}': -1}.get(seg[i], 0); i += 1
            body = seg[:i]
            # hanya key level atas
            d = 0
            for line in body.split('\n'):
                if d == 0:
                    mm = re.match(r"\s*'?([a-z][a-z0-9_]+)'?\s*:", line)
                    if mm:
                        b2 = female if ('FPOSES' in m.group(0) or 'female' in low) else child if ('CPOSES' in m.group(0) or 'child' in low) else male
                        b2.add(mm.group(1))
                d += line.count('{') + line.count('(') + line.count('[') - line.count('}') - line.count(')') - line.count(']')
        for m in expr_re.finditer(t):
            for line in m.group(2).split('\n'):
                mm = re.match(r"\s{1,4}'?([a-z][a-z0-9_]+)'?\s*:", line)
                if mm:
                    exprs.add(mm.group(1))
        if any(seg in f.parts for seg in ('components', 'illustrations', 'scenes', 'cards', 'assets', 'places')) or f.parent == src:
            names |= set(comp_re.findall(t))
    comps[p.name] = sorted(names)
json.dump({'male': sorted(male), 'female': sorted(female), 'child': sorted(child), 'expr': sorted(exprs), 'components': comps}, sys.stdout, indent=1)
