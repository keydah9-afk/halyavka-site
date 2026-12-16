# -*- coding: utf-8 -*-
# «Українська мова, 4 клас» — Надія Кравцова, Алла Савчук («Підручники і посібники», Тернопіль).
# ДВА видання на двох адресах (16.12.2026):
#   /4-klas/gdz-ukr-mova-kravtsova/ — нове видання (титулка: 2025; наказ МОН від 20.08.2025 № 1164), картинки в 2026/;
#   /4-klas/gdz-ukr-mova-kravtsova-2021/ — видання 2021 («Українська мова та читання, частина 1»,
#   Кравцова, Придаток, Романова), картинки N.webp у корені папки.
#
# Нове видання — ОДНА книга (не частини), по вправах: фото/vprava-N.webp → 2026/N.webp.
#   Розділи (h2) і теми (h3) — прямо зі зміст.html. Вправи 354 у підручнику немає (друк: 353 → 355, с. 129–130).
#   Тема «Відмінювання прикметників у множині» двічі (вправи 227–231 і 237–241) — так і в друкованому ЗМІСТі.
# 2021 — кнопки старої сторінки (ImageGallery, коміт OLD_COMMIT), 358 вправ 1–385 з пропусками.
#   У папці лежить ще 299000000000000000000.webp — обрізок картинки 299 без кнопки (сміття, не чіпаємо);
#   звірка його пропускає (IGNORE21).
#
# Запуск: python3 scripts/gdz/gen_kravtsova_ukr4.py [--copy]
#   --copy — спершу скопіювати картинки нового видання з «файлы/…/фото» у public (наявні не перезаписує).
import sys, os, re, shutil, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from zmist_lib import SAVE, REPO, parse, meta_ts, sections_ts, flat_ids, real_files, TYPES

OLD_COMMIT = 'cae43d6'  # останній коміт зі старою сторінкою Кравцової (ImageGallery)
SRC = SAVE + '/укр мова 4 клас Кравцова'
IMG = REPO + '/public/images/4-klas/gdz-ukr-mova-kravtsova'
GRIF = 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 20.08.2025 № 1164)'
NO_EXERCISE = {354}
IGNORE21 = {'299000000000000000000'}


def check(flat, d, what, ignore=frozenset()):
    real = real_files(d) - set(ignore)
    miss, extra, dups = sorted(real - set(flat)), sorted(set(flat) - real), len(flat) - len(set(flat))
    print(f'{what}: кнопок {len(flat)} | файлів {len(real)} | missing {len(miss)} {miss[:8]} | extra {len(extra)} {extra[:8]} | dup {dups}')
    assert not miss and not extra and not dups, f'{what}: звірка не зійшлась'
    return len(real)


def old_list():
    src = subprocess.run(['git', '-C', REPO, 'show', f'{OLD_COMMIT}:src/pages/4-klas/gdz-ukr-mova-kravtsova/index.astro'],
                         capture_output=True, text=True, check=True).stdout
    body = re.search(r'const images = \[(.*?)\];', src, re.S).group(1)
    return [int(x) for x in re.findall(r'\d+', body)]


def copy():
    src, dst = SRC + '/фото', IMG + '/2026'
    os.makedirs(dst, exist_ok=True)
    n = 0
    for f in sorted(os.listdir(src)):
        if not re.fullmatch(r'vprava-\d+\.webp', f):
            continue
        out = dst + '/' + f[7:]
        if not os.path.exists(out):
            shutil.copy2(src + '/' + f, out)
            n += 1
    print(f'скопійовано {n} картинок у {dst}')


def chunks(nums, n):
    return [(f'Вправи {c[0]}–{c[-1]}', c) for c in (nums[i:i + n] for i in range(0, len(nums), n))]


def build():
    secs = []
    for r, ts in parse(SRC + '/зміст.html'):
        topics = []
        for t, xs in ts:
            assert all(re.fullmatch(r'vprava-\d+', x) for x in xs), xs
            topics.append((t, [int(x[7:]) for x in xs]))
        secs.append((r, topics))
    nums = [x for _, ts in secs for _, xs in ts for x in xs]
    assert nums == sorted(nums), 'вправи йдуть не по порядку'
    gaps = set(range(1, nums[-1] + 1)) - set(nums)
    assert gaps == NO_EXERCISE, f'пропуски {sorted(gaps)} ≠ {sorted(NO_EXERCISE)}'
    n = check(flat_ids(secs), IMG + '/2026', 'Кравцова (нове видання)')

    old = old_list()
    secs21 = [('Українська мова та читання 4 клас, частина 1 (видання 2021 року)', chunks(old, 60))]
    n21 = check(flat_ids(secs21), IMG, 'Кравцова (2021)', IGNORE21)

    L = [
        '// Дані книги «Українська мова, 4 клас» — Надія Кравцова, Алла Савчук. ДВА видання на двох адресах.',
        f'// Нове видання (титулка — 2025, наказ № 1164): {n} вправ 1–{nums[-1]} (354 у підручнику немає), розділи й теми — зміст.html.',
        '//   Картинки в 2026/. Сверено: 0/0/0.',
        f'// 2021 («Українська мова та читання, частина 1»): {n21} вправ = кнопки старої сторінки (ImageGallery, коміт {OLD_COMMIT}).',
        '//   Картинки N.webp у корені папки (обрізок 299000000000000000000.webp без кнопки — сміття). Сверено: 0/0/0.',
        '// Згенеровано scripts/gdz/gen_kravtsova_ukr4.py.',
        '',
    ]
    L += meta_ts('meta', {'author': 'Надія Кравцова, Алла Савчук', 'publisher': 'Підручники і посібники', 'city': 'Тернопіль',
                          'year': 2025, 'program': 'НУШ', 'grif': GRIF, 'updatedAt': '2026-12-16'})
    L += meta_ts('meta2021', {'author': 'Надія Кравцова, Ольга Придаток, Валентина Романова', 'year': 2021, 'program': 'НУШ'})
    L += TYPES.split('\n') + sections_ts('sections', secs) + sections_ts('sections2021', secs21)
    L += ['export const exercisesCount = countOf(sections);', 'export const exercisesCount2021 = countOf(sections2021);', '']
    path = REPO + '/src/data/kravtsova-ukr-mova-4.ts'
    open(path, 'w', encoding='utf-8').write('\n'.join(L))
    print('wrote', path, f'| нове: {n} вправ | 2021: {n21}')


if '--copy' in sys.argv:
    copy()
build()
