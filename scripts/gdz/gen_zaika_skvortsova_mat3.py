# -*- coding: utf-8 -*-
# Математика 3 клас, ч.1 і ч.2 — Заїка («Підручники і посібники») і Скворцова («Ранок»), видання 2025.
# Видання ОДНЕ (без EditionSwitch), але картинки одразу в підпапці 2025/ — корінь папки лишається для 2020.
#
# Заїка — по вправах: vprava-N → 2025/N.webp. Розділи (h2) і теми (h3) — зміст.html = друкований ЗМІСТ.
#   «(с. N)» у назвах тем прибираємо, порожні теми (ч.1 «Квест-урок», с. 66–67, без номерів) пропускаємо.
#   Без картинок: ч.1 «Квест-урок»; ч.2 «Мої математичні успіхи» (с. 138–139).
# Скворцова — посторінково: storinka-N → 2025/N.webp. Розбиті сторінки: storinka-N-1 → N.webp («Nа»),
#   storinka-N-2 → N-2.webp («Nб»): галерея шукає точне ім'я, тож #N і пошук «N» відкривають першу половину.
#   Розділи — h2 зміст.html, теми — атрибут title кожної сторінки («Тема — вправи 1–4»).
#   Без картинок лише навчальні проєкти: ч.1 — с. 77, 141; ч.2 — с. 61, 125 (генератор перевіряє).
# Гриф усіх чотирьох PDF — наказ від 07.01.2025 № 22.
#
# Запуск: python3 scripts/gdz/gen_zaika_skvortsova_mat3.py [--copy] [zaika-ch1 zaika-ch2 skvortsova-ch1 skvortsova-ch2]
#   --copy — спершу скопіювати фото в public (наявні файли НЕ перезаписуються).
import sys, os, re, html, shutil
sys.path.insert(0, os.path.dirname(__file__))
from zmist_lib import SAVE, REPO, parse, text, check, meta_ts, sections_ts, flat_ids, real_files, TYPES

GRIF = 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 07.01.2025 № 22)'
UPDATED = '2026-12-22'
COPY = '--copy' in sys.argv
IMG = REPO + '/public/images/3-klas/gdz-matematyka-'


def src_dir(book, part):
    name = f'математика 3 клас {book} частина {part}'
    for sub in ('сделано', 'готово', '.'):
        d = os.path.join(SAVE, sub, name)
        if os.path.isdir(d):
            return d
    raise SystemExit('немає папки: ' + name)


def copy(src, dst, prefix):
    """prefix-N.webp → N.webp; наявний файл з іншим вмістом — помилка, а не перезапис."""
    os.makedirs(dst, exist_ok=True)
    for f in real_files(src):
        assert f.startswith(prefix), f
        # перша половина розбитої сторінки (storinka-7-1) лягає як 7.webp — щоб працював #7
        a, b = f'{src}/{f}.webp', f'{dst}/{re.sub(r"-1$", "", f[len(prefix):]) if prefix == "storinka-" else f[len(prefix):]}.webp'
        if os.path.exists(b):
            assert open(a, 'rb').read() == open(b, 'rb').read(), 'уже є інший файл: ' + b
        else:
            shutil.copyfile(a, b)


def write(path, head, meta, secs, pages=0):
    L = head + ['// Згенеровано scripts/gdz/gen_zaika_skvortsova_mat3.py — руками не правити.', '']
    L += meta_ts('meta', meta) + TYPES.split('\n') + sections_ts('sections', secs)
    L += ['export const exercisesCount = countOf(sections);']
    if pages:  # розбита сторінка — дві кнопки, але одна сторінка
        L += [f'export const pagesCount = {pages};']
    L += ['']
    open(path, 'w', encoding='utf-8').write('\n'.join(L))
    print('wrote', path)


def zaika(part):
    d, total = src_dir('Заїка', part), {1: 594, 2: 626}[part]
    img = f'{IMG}zaika-ch{part}/2025'
    if COPY:
        copy(d + '/фото', img, 'vprava-')
    secs = []
    for r, ts in parse(d + '/зміст.html'):
        ts = [(re.sub(r'\s*\(с\.\s*[\d–-]+\)$', '', t), [int(x.removeprefix('vprava-')) for x in xs]) for t, xs in ts if xs]
        assert ts, 'порожній розділ: ' + r
        secs.append((r, ts))
    assert [x for _, ts in secs for _, xs in ts for x in xs] == list(range(1, total + 1)), 'вправи не наскрізні'
    n = check(flat_ids(secs), img, f'Заїка ч.{part}')
    no = 'Без картинок: «Квест-урок» (с. 66–67).' if part == 1 else 'Без картинок: «Мої математичні успіхи» (с. 138–139).'
    write(f'{REPO}/src/data/zaika-matematyka-3-ch{part}.ts', [
        f'// Дані книги «Математика, 3 клас, частина {part}» — Антоніна Заїка, Світлана Тарнавська, видання 2025.',
        f'// Вправи 1..{total}, розділи й теми — зміст.html (= друкований ЗМІСТ). {no}',
        f'// Картинки в 2025/. Звірено: 0 missing / 0 extra / 0 dup vs {n} файлів.',
    ], {'author': 'Антоніна Заїка, Світлана Тарнавська', 'publisher': 'Підручники і посібники', 'city': 'Тернопіль',
        'year': 2025, 'program': 'НУШ', 'grif': GRIF, 'updatedAt': UPDATED}, secs)


def skvortsova(part):
    d = src_dir('Скворцова', part)
    last, projects = {1: (141, [77, 141]), 2: (125, [61, 125])}[part]
    img = f'{IMG}skvortsova-ch{part}/2025'
    if COPY:
        copy(d + '/фото', img, 'storinka-')
    real = {f.removeprefix('storinka-') for f in real_files(d + '/фото')}
    assert not [r for r in real if re.fullmatch(r'\d+-[3-9]', r)], 'є частини -3 і далі — потрібна буква «в»'
    secs, pages = [], []
    zm = open(d + '/зміст.html', encoding='utf-8').read()
    for m in re.finditer(r'<h2[^>]*>(.*?)</h2>|<a href="готово/storinka-(\d+)\.html"[^>]*title="([^"]*)"', zm, re.S):
        if m.group(1) is not None:
            secs.append((text(m.group(1)), []))
            continue
        p, topic = int(m.group(2)), re.sub(r'\s+—\s+вправ[аи]\s+[\d–]+$', '', text(html.unescape(m.group(3))))
        assert 'вправ' not in topic, topic
        pages.append(p)
        its = [p] if str(p) in real else [(str(p), f'{p}а'), (f'{p}-2', f'{p}б')]
        ts = secs[-1][1]
        if ts and ts[-1][0] == topic:
            ts[-1][1].extend(its)
        else:
            ts.append((topic, its))
    assert len(secs) == 2 and pages == sorted(set(pages))
    assert sorted(set(range(4, last + 1)) - set(pages)) == projects, 'інші пропуски сторінок'
    n = check(flat_ids(secs), img, f'Скворцова ч.{part}')
    write(f'{REPO}/src/data/skvortsova-matematyka-3-ch{part}.ts', [
        f'// Дані книги «Математика, 3 клас, частина {part}» — Світлана Скворцова, Оксана Онопрієнко, видання 2025.',
        f'// Посторінково, сторінок {len(pages)}; розбиті на дві картинки — «Nа»/«Nб». Розділи й теми — зміст.html.',
        f'// Без картинок — с. {projects[0]} і {projects[1]} (навчальні проєкти).',
        f'// Картинки в 2025/. Звірено: 0 missing / 0 extra / 0 dup vs {n} файлів.',
    ], {'author': 'Світлана Скворцова, Оксана Онопрієнко', 'publisher': 'Ранок', 'city': 'Київ • Харків',
        'year': 2025, 'program': 'НУШ', 'grif': GRIF, 'updatedAt': UPDATED}, secs, len(pages))


BOOKS = {'zaika-ch1': (zaika, 1), 'zaika-ch2': (zaika, 2), 'skvortsova-ch1': (skvortsova, 1), 'skvortsova-ch2': (skvortsova, 2)}
for b in [a for a in sys.argv[1:] if a != '--copy'] or BOOKS:
    fn, part = BOOKS[b]
    fn(part)
