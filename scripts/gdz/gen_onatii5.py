# -*- coding: utf-8 -*-
# «Українська мова, 5 клас» — А. Онатій, Т. Ткачук (НУШ, 2022). Книга по ВПРАВАХ 1..465, поділена
# на УРОКИ (як 8 і 9 клас Онатій). Розділи (<h2>) і уроки (<h3>) — прямо зі зміст.html.
# Нові картинки (06.12.2026) — повний набір 1..465; на старій сторінці було 401 з дірками.
# Файли на сайті: vpr-N.webp → N.webp (схема старої сторінки, deep-link-и #N живі).
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from zmist_lib import SAVE, REPO, parse, check, meta_ts, sections_ts, flat_ids, TYPES

ZM = SAVE + "/укр мова 5 клас Онатій/зміст.html"
IMGDIR = REPO + "/public/images/5-klas/gdz-ukr-mova-onatiy"
OUT = REPO + "/src/data/onatii-ukr-mova-5.ts"

secs = []
for rname, lessons in parse(ZM):
    secs.append((rname, [(l, [int(x[4:]) for x in xs]) for l, xs in lessons]))
    assert all(x.startswith('vpr-') for _, xs in lessons for x in xs)
nums = [n for _, ls in secs for _, xs in ls for n in xs]
assert nums == list(range(1, len(nums) + 1)), 'вправи не наскрізні'
n = check(flat_ids(secs), IMGDIR, 'Онатій 5')

L = [
    '// Дані книги «Українська мова, 5 клас» — Анастасія Онатій, Тарас Ткачук (НУШ, 2022).',
    f'// Наскрізні вправи 1..{len(nums)}, за уроками; розділи й уроки — зміст.html.',
    f'// Згенеровано scripts/gdz/gen_onatii5.py. Сверено: 0 missing / 0 extra / 0 dup vs {n} файлів.',
    '',
]
L += meta_ts('meta', {
    'author': 'Анастасія Онатій, Тарас Ткачук',
    'year': 2022,
    'program': 'НУШ',
    'updatedAt': '2026-12-06',
})
L += TYPES.split('\n')
L += sections_ts('sections', secs)
L += ['export const exercisesCount = countOf(sections);', '']
open(OUT, 'w', encoding='utf-8').write('\n'.join(L))
print('wrote', OUT)
