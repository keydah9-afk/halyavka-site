# -*- coding: utf-8 -*-
# Математика 4 клас, частини 1 і 2 — Логачевська (Літера ЛТД). ДВА видання на двох адресах (16.12.2026):
#   …-logachevska-chN/ — видання 2026 (картинки в 2026/), …-logachevska-chN-2021/ — видання 2021 (N.webp у корені).
#
# 2026 — посторінкова книга: фото/stor-N(.webp) → 2026/N.webp, розбиті сторінки stor-N-1/-2 → 2026/N-1.webp,
#   N-2.webp з підписами «Nа», «Nб». Розділи (h2) і теми (h3) — прямо зі зміст.html (збігаються із заголовками PDF).
#   Без картинок лише математичні проєкти: ч.1 — с. 71–72, ч.2 — с. 58–59 (генератор це перевіряє).
# 2021 — кнопки старих сторінок (ImageGallery, до 16.12.2026): ч.1 — 58 сторінок, ч.2 — 100.
#   Увага: у папці 2021 «ч.2» насправді лежить зміст 1 частини (Розділ 1…3) — так було й на старій сторінці.
#
# Запуск: python3 scripts/gdz/gen_logachevska_mat4.py [ch1] [ch2] [--copy]
#   --copy — спершу скопіювати картинки 2026 з «файлы/…/фото» у public (наявні не перезаписує).
import sys, os, re, shutil, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from zmist_lib import SAVE, REPO, parse, check, meta_ts, sections_ts, flat_ids, TYPES

OLD_COMMIT = 'ecae1f9'  # останній коміт зі старими сторінками Логачевської (ImageGallery)
IMG = REPO + '/public/images/4-klas/gdz-matematyka-logachevska-'
GRIF = 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 27.01.2026 № 111)'
GAPS = {'ch1': [71, 72], 'ch2': [58, 59]}  # математичні проєкти — розв'язків немає
NAME = {'ch1': 'частина 1', 'ch2': 'частина 2'}


def src_dir(part):
    d = SAVE + f'/математика 4 клас Логачевська {NAME[part]}'
    if not os.path.isdir(d):
        d = SAVE + f'/готово/математика 4 клас Логачевська {NAME[part]}'
    return d


def old_list(part):
    src = subprocess.run(['git', '-C', REPO, 'show', f'{OLD_COMMIT}:src/pages/4-klas/gdz-matematyka-logachevska-{part}/index.astro'],
                         capture_output=True, text=True, check=True).stdout
    body = re.search(r'const images = \[(.*?)\];', src, re.S).group(1)
    return [int(x) for x in re.findall(r'\d+', body)]


def chunks(nums, n, word):
    return [(f'{word} {c[0]}–{c[-1]}', c) for c in (nums[i:i + n] for i in range(0, len(nums), n))]


def item(x):
    m = re.fullmatch(r'stor-(\d+)(?:-(\d))?', x)
    assert m, x
    return int(m.group(1)) if not m.group(2) else (f'{m.group(1)}-{m.group(2)}', m.group(1) + 'аб'[int(m.group(2)) - 1])


def copy(part):
    src, dst = src_dir(part) + '/фото', IMG + part + '/2026'
    os.makedirs(dst, exist_ok=True)
    n = 0
    for f in sorted(os.listdir(src)):
        if not f.startswith('stor-') or not f.endswith('.webp'):
            continue
        out = dst + '/' + f[5:]
        if not os.path.exists(out):
            shutil.copy2(src + '/' + f, out)
            n += 1
    print(f'{part}: скопійовано {n} картинок у {dst}')


def build(part):
    d = src_dir(part)
    real = {f[:-5] for f in os.listdir(d + '/фото') if f.endswith('.webp') and not f.startswith('._')}
    assert not [r for r in real if re.fullmatch(r'stor-\d+-[3-9]', r)], 'є частини -3 і далі — потрібна буква «в»'
    secs = []
    for r, ts in parse(d + '/зміст.html'):
        topics = []
        for t, xs in ts:
            ys = []
            for x in xs:  # у зміст.html розбита сторінка записана як stor-60 — розгортаємо на stor-60-1, -2
                ys += [x] if x in real else sorted(y for y in real if y.startswith(x + '-'))
            topics.append((t, [item(y) for y in ys]))
        secs.append((r, topics))
    page = lambda it: it if isinstance(it, int) else int(it[0].split('-')[0])
    pages = [page(x) for _, ts in secs for _, xs in ts for x in xs]
    assert pages == sorted(pages), 'сторінки йдуть не по порядку'
    uniq = sorted(set(pages))
    assert sorted(set(range(uniq[0], uniq[-1] + 1)) - set(uniq)) == GAPS[part], 'інші пропуски сторінок'
    n = check(flat_ids(secs), IMG + part + '/2026', f'Логачевська {part} (2026)')
    old = old_list(part)
    secs21 = [(f'Математика 4 клас, {NAME[part]} (видання 2021 року)', chunks(old, 30 if len(old) < 70 else 34, 'Сторінки'))]
    n21 = check(flat_ids(secs21), IMG + part, f'Логачевська {part} (2021)')

    no = part[-1]
    L = [
        f'// Дані книги «Математика, 4 клас, частина {no}» — Світлана Логачевська, Оксана Ларіна, Людмила Паук. ДВА видання на двох адресах.',
        f'// 2026 (Літера ЛТД): посторінково, сторінок {len(uniq)} ({n} картинок; розбиті сторінки — «Nа», «Nб»),',
        f'//   розділи й теми — зміст.html. Сторінок {GAPS[part][0]}–{GAPS[part][1]} (математичний проєкт) немає. Картинки в 2026/.',
        f'//   Сверено: 0/0/0 vs {n} файлів.',
        f'// 2021: {len(old)} сторінок старої сторінки (ImageGallery, коміт {OLD_COMMIT}), картинки N.webp у корені.',
        f'//   Сверено: 0/0/0 vs {n21} файлів.',
        f'// Згенеровано scripts/gdz/gen_logachevska_mat4.py {part}.',
        '',
    ]
    L += meta_ts('meta', {'author': 'Світлана Логачевська, Оксана Ларіна, Людмила Паук', 'publisher': 'Літера ЛТД', 'city': 'Київ',
                          'year': 2026, 'program': 'НУШ', 'grif': GRIF, 'updatedAt': '2026-12-16'})
    L += meta_ts('meta2021', {'author': 'Світлана Логачевська, Тетяна Логачевська', 'year': 2021, 'program': 'НУШ'})
    L += TYPES.split('\n') + sections_ts('sections', secs) + sections_ts('sections2021', secs21)
    L += ['export const exercisesCount = countOf(sections);', 'export const exercisesCount2021 = countOf(sections2021);', '']
    path = REPO + f'/src/data/logachevska-matematyka-4-{part}.ts'
    open(path, 'w', encoding='utf-8').write('\n'.join(L))
    print('wrote', path, f'| 2026: {len(uniq)} стор. / {n} картинок | 2021: {len(old)}')


args = [a for a in sys.argv[1:] if not a.startswith('--')] or ['ch1', 'ch2']
for p in args:
    if '--copy' in sys.argv:
        copy(p)
    build(p)
