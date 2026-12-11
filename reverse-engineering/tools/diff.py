"""Pair classes across two Obsidian builds, label them with obsidian.d.ts names, diff their methods.
Usage: python3 -I diff.py <left.json> <right.json> <obsidian.d.ts> <out.json>
"""
import json, re, sys
from collections import defaultdict

left_p, right_p, dts_p, out_p = sys.argv[1:5]
L = json.load(open(left_p)); R = json.load(open(right_p))

# ---- obsidian.d.ts: class/interface -> member names (methods + properties) ----
dts = {}
cur = None
for line in open(dts_p):
    m = re.match(r'^export (?:declare )?(?:abstract )?(class|interface) (\w+)', line)
    if m:
        cur = m.group(2); dts[cur] = {'kind': m.group(1), 'methods': set(), 'members': set()}; continue
    if cur and line.startswith('}'):
        cur = None; continue
    if cur:
        mm = re.match(r'^    (?:static |abstract |readonly |protected |get |set )*(\w+)\??(<[^(]*>)?\(', line)
        if mm: dts[cur]['methods'].add(mm.group(1)); dts[cur]['members'].add(mm.group(1)); continue
        pm = re.match(r'^    (?:static |readonly |get |set )*(\w+)\??:', line)
        if pm: dts[cur]['members'].add(pm.group(1))

def names(c): return {m['name'] for m in c['methods'].values()}

def label(classes):
    """Each d.ts class with >=3 methods -> best bundle class by method coverage."""
    out = {}
    for dn, d in dts.items():
        if len(d['methods']) < 3: continue
        best = None
        for i, c in enumerate(classes):
            n = names(c); ov = len(n & d['methods'])
            if ov < 3: continue
            cov = ov / len(d['methods'])
            score = (cov, -len(n - d['members']))
            if cov >= 0.5 and (best is None or score > best[0]): best = (score, i)
        if best: out.setdefault(best[1], []).append((best[0][0], dn))
    # a bundle class may win several d.ts names (e.g. base + subclass); keep highest coverage
    return {i: max(v)[1] for i, v in out.items()}

labL, labR = label(L), label(R)

# ---- pair classes: unique best Jaccard on method-name sets ----
idx = defaultdict(set)
for j, c in enumerate(R):
    for n in c['methods']: idx[n].add(j)
cands = []
for i, c in enumerate(L):
    a = set(c['methods'])
    if len(a) < 2: continue
    seen = set()
    for n in a: seen |= idx[n]
    for j in seen:
        b = set(R[j]['methods']); inter = len(a & b)
        if inter < 2: continue
        jac = inter / len(a | b)
        if jac >= 0.4: cands.append((jac, inter, i, j))
cands.sort(reverse=True)
pairL, pairR = {}, {}
for jac, inter, i, j in cands:
    if i in pairL or j in pairR: continue
    pairL[i] = (j, jac); pairR[j] = i

def jacc(a, b):
    a, b = set(a), set(b)
    return len(a & b) / len(a | b) if a | b else 0

def diff_pair(i, j):
    a, b = L[i]['methods'], R[j]['methods']
    removed = sorted(set(a) - set(b)); added = sorted(set(b) - set(a))
    # rename candidates: removed/added with similar body features (property names + string literals)
    rc = []
    for r in removed:
        for x in added:
            fa, fb = a[r]['feats'], b[x]['feats']
            if len(fa) >= 3 and len(fb) >= 3:
                s = jacc(fa, fb)
                if s >= 0.5: rc.append((s, r, x))
    rc.sort(reverse=True); used_r, used_a, renames = set(), set(), []
    for s, r, x in rc:
        if r in used_r or x in used_a: continue
        used_r.add(r); used_a.add(x); renames.append({'from': r, 'to': x, 'body_similarity': round(s, 2)})
    return ([r for r in removed if r not in used_r], [x for x in added if x not in used_a], renames)

def doc(lbl, name):
    base = name.replace('static ', '')
    return bool(lbl and lbl in dts and base in dts[lbl]['members'])

rows = []
for i, (j, jac) in pairL.items():
    lbl = labR.get(j) or labL.get(i)
    rem, add, ren = diff_pair(i, j)
    if not (rem or add or ren): continue
    rows.append({
        'label': lbl, 'label_left': labL.get(i), 'label_right': labR.get(j),
        'min_left': L[i].get('name'), 'min_right': R[j].get('name'),
        'pair_jaccard': round(jac, 2), 'methods_left': len(L[i]['methods']), 'methods_right': len(R[j]['methods']),
        'removed': [{'name': r, 'kind': L[i]['methods'][r]['kind'], 'documented': doc(lbl, r)} for r in rem],
        'added': [{'name': x, 'kind': R[j]['methods'][x]['kind'], 'documented': doc(lbl, x)} for x in add],
        'renamed': ren,
    })

unL = [i for i in range(len(L)) if i not in pairL and len(L[i]['methods']) >= 2]
unR = [j for j in range(len(R)) if j not in pairR and len(R[j]['methods']) >= 2]
res = {
    'counts': {'left_classes': len(L), 'right_classes': len(R), 'paired': len(pairL),
               'paired_with_changes': len(rows), 'unpaired_left': len(unL), 'unpaired_right': len(unR),
               'labeled_left': len(labL), 'labeled_right': len(labR)},
    'label_mismatch': [{'left': labL.get(i), 'right': labR.get(j)} for i, (j, _) in pairL.items()
                        if (labL.get(i) or labR.get(j)) and labL.get(i) != labR.get(j)],
    'labeled_unpaired_left': [{'label': labL[i], 'methods': sorted(names(L[i]))} for i in unL if i in labL],
    'labeled_unpaired_right': [{'label': labR[j], 'methods': sorted(names(R[j]))} for j in unR if j in labR],
    'unpaired_left': [{'methods': sorted(L[i]['methods'])} for i in unL],
    'unpaired_right': [{'methods': sorted(R[j]['methods'])} for j in unR],
    'changes': sorted(rows, key=lambda r: (r['label'] is None, r['label'] or '', -len(r['removed']) - len(r['added']))),
}
json.dump(res, open(out_p, 'w'), indent=1)
print(json.dumps(res['counts']))
print('label mismatches:', res['label_mismatch'])
print('labeled unpaired L:', [x['label'] for x in res['labeled_unpaired_left']])
print('labeled unpaired R:', [x['label'] for x in res['labeled_unpaired_right']])
print('labels R:', sorted(labR.values()))
