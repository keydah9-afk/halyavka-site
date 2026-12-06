# -*- coding: utf-8 -*-
# «Українська мова, 4 клас» — Катерина Пономарьова, Любов Гайова. ДВА видання на одній сторінці
# /4-klas/gdz-ukr-mova-ponomareva/ (вибір видання — EditionPicker):
#   2026, частина 1 (НУШ, УОВЦ «Оріон») — посторінкова: stor-N → public/…/gdz-ukr-mova-ponomareva/2026/N.webp,
#     розділи (h2) і теми (h3) — зміст.html. Частина 2 ще не готова: коли доїде — дописати сюди.
#   2021 (стара сторінка) — сторінки 4..159 (без 43 і 53), N.webp у корені папки (адреси не змінились).
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from zmist_lib import SAVE, REPO, parse, check, meta_ts, sections_ts, flat_ids, TYPES

ZM = SAVE + "/укр. мова 4 клас Пономарьова частина 1/зміст.html"
IMG = REPO + "/public/images/4-klas/gdz-ukr-mova-ponomareva"
OUT = REPO + "/src/data/ponomareva-ukr-mova-4.ts"

secs = []
for rname, topics in parse(ZM):
    assert all(x.startswith('stor-') for _, xs in topics for x in xs)
    secs.append((rname, [(t, [int(x[5:]) for x in xs]) for t, xs in topics]))
pages = [n for _, ts in secs for _, xs in ts for n in xs]
assert pages == sorted(pages), 'сторінки не по порядку'
n = check(flat_ids(secs), IMG + '/2026', 'Пономарьова 2026 ч.1')

old = [p for p in range(4, 160) if p not in (43, 53)]
real21 = {f[:-5] for f in os.listdir(IMG) if f.endswith('.webp')}
assert set(map(str, old)) <= real21, '2021: нема картинки'
old21 = [('Українська мова 4 клас (видання 2021 року)', [
    (f'Сторінки {ch[0]}–{ch[-1]}', ch) for ch in (old[i:i + 40] for i in range(0, len(old), 40))
])]

L = [
    '// Дані книги «Українська мова, 4 клас» — Катерина Пономарьова, Любов Гайова. Два видання на одній сторінці.',
    f'// 2026, частина 1: сторінки {pages[0]}..{pages[-1]} за розділами й темами зміст.html, картинки в підпапці 2026/.',
    f'//   Сверено: 0 missing / 0 extra / 0 dup vs {n} файлів.',
    '// 2021: сторінки 4..159 (без 43 і 53), як на старій сторінці; картинки N.webp у корені папки.',
    '// Згенеровано scripts/gdz/gen_ponomareva_ukr4.py.',
    '',
]
L += meta_ts('meta', {
    'author': 'Катерина Пономарьова, Любов Гайова',
    'publisher': 'УОВЦ «Оріон»',
    'city': 'Київ',
    'year': 2026,
    'program': 'НУШ',
    'grif': 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 27.01.2026 № 111)',
    'updatedAt': '2026-12-06',
})
L += meta_ts('meta2021', {'author': 'Катерина Пономарьова, Любов Гайова', 'year': 2021, 'program': 'НУШ'})
L += TYPES.split('\n') + sections_ts('sections', secs) + sections_ts('sections2021', old21)
L += ['export const exercisesCount = countOf(sections);', 'export const exercisesCount2021 = countOf(sections2021);', '']
open(OUT, 'w', encoding='utf-8').write('\n'.join(L))
print('wrote', OUT)
