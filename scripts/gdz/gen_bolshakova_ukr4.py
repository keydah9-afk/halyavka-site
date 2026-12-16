# -*- coding: utf-8 -*-
# «Українська мова та читання, 4 клас», частини 1 і 2 — Інна Большакова, Ігор Хворостяний (Ранок).
# ДВА видання на двох адресах (16.12.2026):
#   …-bolshakova-chN/ — видання 2026 (картинки в 2026/), …-bolshakova-chN-2021/ — видання 2021 (N.webp у корені).
#
# 2026 — посторінкова книга: фото/stor-N.webp → 2026/N.webp. Розділи (h2) і теми (h3) — прямо зі зміст.html;
#   однакові теми, що йдуть поспіль, зливаються в одну. Сторінок без картинок (тексти «Читання з розумінням»,
#   де лише усні запитання) у зміст.html теж немає — звірка 0/0/0 це покриває.
# 2021 — сторінки старої сторінки (ImageGallery, до 16.12.2026), картинки в корені папки:
#   ч.1 — масив старої сторінки (97 = файли). ч.2 — на старій сторінці стояв масив ч.1 (копіпаст):
#   18 його кнопок вели на неіснуючі картинки, а 18 картинок ч.2 не мали кнопок. Тепер кнопки ч.2 = реальні файли (97).
#
# Запуск: python3 scripts/gdz/gen_bolshakova_ukr4.py [ch1] [ch2] [--copy]
#   --copy — спершу скопіювати картинки 2026 з «файлы/…/фото» у public (наявні не перезаписує).
import sys, os, re, shutil, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from zmist_lib import SAVE, REPO, parse, check, meta_ts, sections_ts, flat_ids, real_files, TYPES

OLD_COMMIT = '3fb1dea'  # останній коміт зі старими сторінками Большакової (ImageGallery)
IMG = REPO + '/public/images/4-klas/gdz-ukr-mova-bolshakova-'
GRIF = 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 20.08.2025 № 1164)'
NAME = {'ch1': 'частина 1', 'ch2': 'частина 2'}


def src_dir(part):
    d = SAVE + f'/укр мова 4 клас Большакова {NAME[part]}'
    if not os.path.isdir(d):
        d = SAVE + f'/готово/укр мова 4 клас Большакова {NAME[part]}'
    return d


def old_list(part):
    src = subprocess.run(['git', '-C', REPO, 'show', f'{OLD_COMMIT}:src/pages/4-klas/gdz-ukr-mova-bolshakova-{part}/index.astro'],
                         capture_output=True, text=True, check=True).stdout
    body = re.search(r'const images = \[(.*?)\];', src, re.S).group(1)
    return [int(x) for x in re.findall(r'\d+', body)]


def chunks(nums, n, word):
    return [(f'{word} {c[0]}–{c[-1]}', c) for c in (nums[i:i + n] for i in range(0, len(nums), n))]


def copy(part):
    src, dst = src_dir(part) + '/фото', IMG + part + '/2026'
    os.makedirs(dst, exist_ok=True)
    n = 0
    for f in sorted(os.listdir(src)):
        if not re.fullmatch(r'stor-\d+\.webp', f):
            continue
        out = dst + '/' + f[5:]
        if not os.path.exists(out):
            shutil.copy2(src + '/' + f, out)
            n += 1
    print(f'{part}: скопійовано {n} картинок у {dst}')


def build(part):
    secs = []
    for r, ts in parse(src_dir(part) + '/зміст.html'):
        topics = []
        for t, xs in ts:
            assert all(re.fullmatch(r'stor-\d+', x) for x in xs), xs
            nums = [int(x[5:]) for x in xs]
            if topics and topics[-1][0] == t:
                topics[-1][1].extend(nums)
            else:
                topics.append((t, nums))
        secs.append((r, topics))
    pages = [x for _, ts in secs for _, xs in ts for x in xs]
    assert pages == sorted(pages), 'сторінки йдуть не по порядку'
    n = check(flat_ids(secs), IMG + part + '/2026', f'Большакова {part} (2026)')
    gaps = sorted(set(range(pages[0], pages[-1] + 1)) - set(pages))

    old = old_list(part)
    real21 = sorted(int(x) for x in real_files(IMG + part))
    if part == 'ch1':
        assert old == real21, 'ч.1 2021: масив старої сторінки ≠ файли'
    lost = sorted(set(old) - set(real21))  # кнопки старої сторінки без картинки (були 404)
    new = sorted(set(real21) - set(old))
    secs21 = [(f'Українська мова та читання 4 клас, {NAME[part]} (видання 2021 року)', chunks(real21, 33, 'Сторінки'))]
    n21 = check(flat_ids(secs21), IMG + part, f'Большакова {part} (2021)')

    no = part[-1]
    L = [
        f'// Дані книги «Українська мова та читання, 4 клас, частина {no}» — Інна Большакова, Ігор Хворостяний. ДВА видання на двох адресах.',
        f'// 2026 (Ранок): посторінково, {n} сторінок {pages[0]}–{pages[-1]}, розділи й теми — зміст.html. Картинки в 2026/.',
        f'//   Без картинок (тексти для читання, лише усні запитання): {", ".join(map(str, gaps))}.',
        f'//   Сверено: 0/0/0 vs {n} файлів.',
        f'// 2021: {n21} сторінок = файли N.webp у корені папки (стара сторінка — ImageGallery, коміт {OLD_COMMIT}).',
    ]
    if lost or new:
        L += [f'//   На старій сторінці стояв масив ч.1: кнопки {", ".join(map(str, lost))} вели на неіснуючі картинки,',
              f'//   а сторінки {", ".join(map(str, new))} не мали кнопок. Тепер кнопки = реальні файли.']
    L += [f'//   Сверено: 0/0/0 vs {n21} файлів.', f'// Згенеровано scripts/gdz/gen_bolshakova_ukr4.py {part}.', '']
    L += meta_ts('meta', {'author': 'Інна Большакова, Ігор Хворостяний', 'publisher': 'Ранок', 'city': 'Київ • Харків',
                          'year': 2026, 'program': 'НУШ', 'grif': GRIF, 'updatedAt': '2026-12-16'})
    L += meta_ts('meta2021', {'author': 'Інна Большакова, Ігор Хворостяний', 'year': 2021, 'program': 'НУШ'})
    L += TYPES.split('\n') + sections_ts('sections', secs) + sections_ts('sections2021', secs21)
    L += ['export const exercisesCount = countOf(sections);', 'export const exercisesCount2021 = countOf(sections2021);', '']
    path = REPO + f'/src/data/bolshakova-ukr-mova-4-{part}.ts'
    open(path, 'w', encoding='utf-8').write('\n'.join(L))
    print('wrote', path, f'| 2026: {n} стор., без картинок {gaps} | 2021: {n21} (старих кнопок без картинки {lost}, нових {new})')


args = [a for a in sys.argv[1:] if not a.startswith('--')] or ['ch1', 'ch2']
for p in args:
    if '--copy' in sys.argv:
        copy(p)
    build(p)
