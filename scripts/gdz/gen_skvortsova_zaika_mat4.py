# -*- coding: utf-8 -*-
# Математика 4 клас, частина 1 — Скворцова (Ранок) і Заїка («Підручники і посібники») — ДВА видання на одній сторінці
# (EditionPicker): 2026 — картинки в підпапці 2026/, 2021 — як було, N.webp у корені папки.
#
# Скворцова 2026 — посторінкова: storinka-N → 2026/N.webp; сторінки 46, 50, 53 розбиті на дві
#   картинки (46-1, 46-2 …) з підписами «46а», «46б». Теми = уроки (h2 зміст.html), розділи — з PDF
#   (заголовки «РОЗДІЛ N» на с. 4, 28, 76, 110; с. 136–141 — геометричні фігури).
# Заїка 2026 — по вправах 1..717 + «Мої математичні успіхи» (uspikhy-N, підписи У1…У14).
#   Теми = уроки (h2 зміст.html з «(с. N)»), розділи — друкований ЗМІСТ PDF (с. 4, 44, 66, 93, 115, 139).
# 2021 — кнопки старих сторінок (ImageGallery) до 08.12.2026: Скворцова — 125 сторінок,
#   Заїка — 1..718 (файли mmu-N на старій сторінці не показувались — і зараз ні).
# Заїка ч.2 (16.12.2026) — та сама схема; дві адреси: …-zaika-ch2/ (2026) і …-zaika-ch2-2021/.
#   2026: вправи 1..656 (вправи 622 у підручнику НЕМАЄ — нумерація стрибає 621 → 623) + uspikhy-1..8.
#   Розділи 6–15 — заголовки сторінок PDF (у підручнику розділ 12 надруковано як «Розділ 6» — виправлено).
#   2021: кнопки 1..648 старої сторінки (ImageGallery, коміт 6a73509) + mmu-1..10 («Мої математичні
#   успіхи», раніше не показувались) — щоб звірка 2021 теж була 0/0/0.
# Скворцова ч.2 (16.12.2026) — так само, дві адреси: …-skvortsova-ch2/ (2026) і …-skvortsova-ch2-2021/.
#   2026: 134 сторінки = 150 картинок (16 сторінок розбиті на -1/-2 → «7а», «7б»); розділи 5–8 — div.part
#   зміст.html = заголовки PDF; с. 44, 83, 125, 139 — навчальні проєкти, картинок немає. Гриф з PDF: № 1164.
#   2021 (22.12.2026): 114 сторінок = файли 2021/. До цього на адресі -2021 стояли 125 картинок у корені папки —
#   це відповіді до 1-Ї ЧАСТИНИ (Розділи 1–4), залиті помилково; у 2021/ їх НЕ копіювати. Немає сторінок
#   41, 52, 76, 77, 79, 81–83, 89, 93, 97, 101, 105, 118, 128, 131 — їх немає і в джерелі.
import sys, os, re, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from zmist_lib import SAVE, REPO, parse, check, meta_ts, sections_ts, flat_ids, TYPES

OLD_COMMIT = '494ff89'  # останній коміт зі старими сторінками


def old_list(book, part='ch1', commit=OLD_COMMIT):
    src = subprocess.run(['git', '-C', REPO, 'show', f'{commit}:src/pages/4-klas/gdz-matematyka-{book}-{part}/index.astro'],
                         capture_output=True, text=True, check=True).stdout
    body = re.search(r'const images = \[(.*?)\];', src, re.S).group(1)
    return [int(x) for x in re.findall(r'\d+', body)]


def chunks(nums, n, word):
    return [(f'{word} {c[0]}–{c[-1]}', c) for c in (nums[i:i + n] for i in range(0, len(nums), n))]


def lessons(zm, conv):
    """[(урок, [items])] у порядку зміста (у цих змістах уроки — h2, тем h3 немає)."""
    return [(re.sub(r'\s*\(с\.\s*[\d–-]+\)$', '', r), [conv(x) for _, xs in ts for x in xs]) for r, ts in parse(zm)]


def group(less, starts, first_page):
    """Розкласти уроки по розділах за номером сторінки першої кнопки уроку."""
    out = [(name, []) for name, _ in starts]
    for title, items in less:
        p = first_page(title, items)
        k = max(i for i, (_, s) in enumerate(starts) if s <= p)
        out[k][1].append((title, items))
    return [(r, ts) for (r, _), (_, ts) in zip(starts, out) if ts]


def write(path, head, meta, secs, secs21, n26, updated21=None):
    L = head + ['']
    L += meta_ts('meta', meta)
    m21 = {'author': meta['author'], 'year': 2021, 'program': 'НУШ'}
    if updated21:
        m21['updatedAt'] = updated21
    L += meta_ts('meta2021', m21)
    L += TYPES.split('\n') + sections_ts('sections', secs) + sections_ts('sections2021', secs21)
    L += ['export const exercisesCount = countOf(sections);', 'export const exercisesCount2021 = countOf(sections2021);', '']
    open(path, 'w', encoding='utf-8').write('\n'.join(L))
    print('wrote', path)


GRIF = 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 27.01.2026 № 111)'
IMG = REPO + '/public/images/4-klas/gdz-matematyka-'


def skv_item(x):
    m = re.fullmatch(r'storinka-(\d+)(?:-(\d))?', x)
    assert m, x
    return int(m.group(1)) if not m.group(2) else (f'{m.group(1)}-{m.group(2)}', m.group(1) + 'аб'[int(m.group(2)) - 1])


def zai_item(x):
    if x.startswith('vprava-'):
        return int(x[7:])
    assert x.startswith('uspikhy-'), x
    return (x, 'У' + x[8:])


# ---------- Скворцова ----------
def skvortsova():
    SKV = SAVE + '/математика 4 клас Скворцова частина 1'
    if not os.path.isdir(SKV):
        SKV = SAVE + '/готово/математика 4 клас Скворцова частина 1'
    # у зміст.html розбиті сторінки записані як storinka-46 — розгортаємо на дві картинки
    zm_items = lessons(SKV + '/зміст.html', lambda x: x)
    real = {f[:-5] for f in os.listdir(SKV + '/фото') if f.endswith('.webp')}
    less = []
    for t, xs in zm_items:
        ys = []
        for x in xs:
            ys += [x] if x in real else sorted(r for r in real if r.startswith(x + '-'))
        less.append((t, [skv_item(y) for y in ys]))
    page = lambda it: it if isinstance(it, int) else int(it[0].split('-')[0])
    skv = group(less, [
        ('Розділ 1. Узагальнюємо та систематизуємо вивчене в 3 класі', 4),
        ('Розділ 2. Вивчаємо письмові прийоми множення і ділення', 28),
        ('Розділ 3. Вивчаємо нумерацію багатоцифрових чисел', 76),
        ('Розділ 4. Додаємо і віднімаємо багатоцифрові числа', 110),
        ('Геометричні фігури', 136),
    ], lambda t, items: page(items[0]))
    n = check(flat_ids(skv), IMG + 'skvortsova-ch1/2026', 'Скворцова ч.1 (2026)')
    old = old_list('skvortsova')
    skv21 = [('Математика 4 клас, частина 1 (видання 2021 року)', chunks(old, 40, 'Сторінки'))]
    n21 = check(flat_ids(skv21), IMG + 'skvortsova-ch1', 'Скворцова ч.1 (2021)')
    write(REPO + '/src/data/skvortsova-matematyka-4-ch1.ts', [
        '// Дані книги «Математика, 4 клас, частина 1» — Світлана Скворцова, Оксана Онопрієнко. ДВА видання (EditionPicker).',
        f'// 2026 (Ранок): посторінково, уроки — зміст.html, розділи — PDF. Картинки в 2026/. Сверено: 0/0/0 vs {n} файлів.',
        f'// 2021: {len(old)} сторінок старої сторінки, картинки N.webp у корені. Сверено: 0/0/0 vs {n21} файлів.',
        '// Згенеровано scripts/gdz/gen_skvortsova_zaika_mat4.py.',
    ], {'author': 'Світлана Скворцова, Оксана Онопрієнко', 'publisher': 'Ранок', 'city': 'Київ • Харків', 'year': 2026,
        'program': 'НУШ', 'grif': GRIF, 'updatedAt': '2026-12-08'}, skv, skv21, n)


# ---------- Заїка ----------
def zaika_ch1():
    ZAI = SAVE + '/математика 4 клас Заїка частина 1'



    raw = parse(ZAI + '/зміст.html')
    less = [(re.sub(r'\s*\(с\.\s*[\d–-]+\)$', '', r), [zai_item(x) for _, xs in ts for x in xs],
             int(re.search(r'\(с\.\s*(\d+)', r).group(1))) for r, ts in raw]
    pages = {t + str(i): p for i, (t, _, p) in enumerate(less)}
    starts = [
        ('Розділ 1. Повторення вивченого матеріалу в 3 класі', 4),
        ('Розділ 2. Письмове множення і ділення на одноцифрове число', 44),
        ('Розділ 3. Письмове множення і ділення на двоцифрове число', 66),
        ('Розділ 4. Нумерація багатоцифрових чисел', 93),
        ('Розділ 5. Використання нумерації для виконання дій. Усні обчислення', 115),
        ('Мої математичні успіхи', 139),
    ]
    out = [(name, []) for name, _ in starts]
    for t, items, p in less:
        k = max(i for i, (_, s) in enumerate(starts) if s <= p)
        out[k][1].append((t, items))
    zai = [(r, ts) for r, ts in out if ts]
    nums = [x for _, ts in zai for _, xs in ts for x in xs if isinstance(x, int)]
    assert nums == list(range(1, len(nums) + 1)), 'вправи не наскрізні'
    n = check(flat_ids(zai), IMG + 'zaika-ch1/2026', 'Заїка ч.1 (2026)')
    old = old_list('zaika')
    zai21 = [('Математика 4 клас, частина 1 (видання 2021 року)', chunks(old, 100, 'Вправи'))]
    real21 = {f[:-5] for f in os.listdir(IMG + 'zaika-ch1') if f.endswith('.webp')}
    assert set(map(str, old)) <= real21
    print('Заїка ч.1 (2021): кнопок', len(old))
    write(REPO + '/src/data/zaika-matematyka-4-ch1.ts', [
        '// Дані книги «Математика, 4 клас, частина 1» — Антоніна Заїка, Світлана Тарнавська. ДВА видання (EditionPicker).',
        f'// 2026: вправи 1..{len(nums)} + «Мої математичні успіхи», уроки — зміст.html, розділи — ЗМІСТ PDF. Картинки в 2026/.',
        f'//   Сверено: 0/0/0 vs {n} файлів.',
        f'// 2021: {len(old)} вправ старої сторінки, картинки N.webp у корені.',
        '// Згенеровано scripts/gdz/gen_skvortsova_zaika_mat4.py.',
    ], {'author': 'Антоніна Заїка, Світлана Тарнавська', 'publisher': 'Підручники і посібники', 'city': 'Тернопіль', 'year': 2026, 'program': 'НУШ', 'grif': GRIF,
        'updatedAt': '2026-12-08'}, zai, zai21, n)


# ---------- Заїка ч.2 ----------
def zaika_ch2():
    ZAI2 = SAVE + '/математика 4 клас Заїка частина 2'
    raw = parse(ZAI2 + '/зміст.html')
    less = [(re.sub(r'\s*\(с\.\s*[\d–-]+\)$', '', r), [zai_item(x) for _, xs in ts for x in xs],
             int(re.search(r'\(с\.\s*(\d+)', r).group(1))) for r, ts in raw]
    starts = [
        ('Розділ 6. Дії з багатоцифровими числами. Письмове додавання і віднімання', 4),
        ('Розділ 7. Письмове множення багатоцифрового числа на одноцифрове', 16),
        ('Розділ 8. Площа', 24),
        ('Розділ 9. Письмове ділення багатоцифрового числа на одноцифрове', 47),
        ('Розділ 10. Швидкість тіла в прямолінійному рівномірному русі', 59),
        ('Розділ 11. Письмове множення на двоцифрове число', 75),
        ('Розділ 12. Письмове ділення багатоцифрового числа на двоцифрове', 90),
        ('Розділ 13. Письмове множення на трицифрове число', 105),
        ('Розділ 14. Письмове ділення на трицифрове число', 113),
        ('Розділ 15. Звичайні дроби', 124),
        ('Мої математичні успіхи', 139),
    ]
    out = [(name, []) for name, _ in starts]
    for t, items, p in less:
        k = max(i for i, (_, s) in enumerate(starts) if s <= p)
        out[k][1].append((t, items))
    zai2 = [(r, ts) for r, ts in out if ts]
    assert len(zai2) == len(starts), 'порожній розділ'
    nums = [x for _, ts in zai2 for _, xs in ts for x in xs if isinstance(x, int)]
    assert nums == [v for v in range(1, 657) if v != 622], 'вправи 2026 не 1..656 без 622'
    n = check(flat_ids(zai2), IMG + 'zaika-ch2/2026', 'Заїка ч.2 (2026)')
    old = old_list('zaika', 'ch2', '6a73509')
    assert old == list(range(1, 649)), 'стара сторінка ч.2 — не 1..648'
    mmu = sorted((f[:-5] for f in os.listdir(IMG + 'zaika-ch2') if re.fullmatch(r'mmu-\d+\.webp', f)), key=lambda x: int(x[4:]))
    zai2_21 = [('Математика 4 клас, частина 2 (видання 2021 року)', chunks(old, 100, 'Вправи')),
               ('Мої математичні успіхи', [('Мої математичні успіхи', [(x, 'У' + x[4:]) for x in mmu])])]
    n21 = check(flat_ids(zai2_21), IMG + 'zaika-ch2', 'Заїка ч.2 (2021)')
    write(REPO + '/src/data/zaika-matematyka-4-ch2.ts', [
        '// Дані книги «Математика, 4 клас, частина 2» — Антоніна Заїка, Світлана Тарнавська. ДВА видання на двох адресах.',
        f'// 2026: вправи 1..656 (вправи 622 у підручнику немає) + «Мої математичні успіхи», уроки — зміст.html,',
        f'//   розділи — заголовки сторінок PDF. Картинки в 2026/. Сверено: 0/0/0 vs {n} файлів.',
        f'// 2021: {len(old)} вправ старої сторінки + {len(mmu)} «Мої математичні успіхи» (mmu-N), картинки в корені.',
        f'//   Сверено: 0/0/0 vs {n21} файлів.',
        '// Згенеровано scripts/gdz/gen_skvortsova_zaika_mat4.py.',
    ], {'author': 'Антоніна Заїка, Світлана Тарнавська', 'publisher': 'Підручники і посібники', 'city': 'Тернопіль', 'year': 2026, 'program': 'НУШ', 'grif': GRIF,
        'updatedAt': '2026-12-16'}, zai2, zai2_21, n)


# ---------- Скворцова ч.2 ----------
def skvortsova_ch2():
    SKV2 = SAVE + '/математика 4 клас Скворцова частина 2'
    if not os.path.isdir(SKV2):
        SKV2 = SAVE + '/готово/математика 4 клас Скворцова частина 2'
    real = {f[:-5] for f in os.listdir(SKV2 + '/фото') if f.endswith('.webp') and not f.startswith('._')}
    assert not [r for r in real if re.fullmatch(r'storinka-\d+-[3-9]', r)], 'є частини -3 і далі — потрібна буква «в»'
    less = []
    for t, xs in lessons(SKV2 + '/зміст.html', lambda x: x):
        ys = []
        for x in xs:
            ys += [x] if x in real else sorted(r for r in real if r.startswith(x + '-'))
        less.append((t, [skv_item(y) for y in ys]))
    page = lambda it: it if isinstance(it, int) else int(it[0].split('-')[0])
    # розділи — div.part у зміст.html = заголовки «РОЗДІЛ N» у PDF (с. 4, 45, 84, 126); нумерація продовжує ч.1
    skv2 = group(less, [
        ('Розділ 5. Множимо і ділимо багатоцифрове число на одноцифрове', 4),
        ('Розділ 6. Вивчаємо письмове множення і ділення на двоцифрове та трицифрове числа', 45),
        ('Розділ 7. Знаходимо площі фігур. Вивчаємо дроби', 84),
        ('Розділ 8. Вимірюємо час. Узагальнюємо вивчене в 4 класі', 126),
    ], lambda t, items: page(items[0]))
    assert len(skv2) == 4, 'порожній розділ'
    pages = sorted({page(x) for _, ts in skv2 for _, xs in ts for x in xs})
    assert sorted(set(range(4, 142)) - set(pages)) == [44, 83, 125, 139], 'інші пропуски сторінок'  # 4 навчальні проєкти
    n = check(flat_ids(skv2), IMG + 'skvortsova-ch2/2026', 'Скворцова ч.2 (2026)')
    img21 = IMG + 'skvortsova-ch2/2021'
    old = sorted(int(f[:-5]) for f in os.listdir(img21) if re.fullmatch(r'\d+\.webp', f))
    skv2_21 = [('Математика 4 клас, частина 2 (видання 2021 року)', chunks(old, 38, 'Сторінки'))]
    n21 = check(flat_ids(skv2_21), img21, 'Скворцова ч.2 (2021)')
    write(REPO + '/src/data/skvortsova-matematyka-4-ch2.ts', [
        '// Дані книги «Математика, 4 клас, частина 2» — Світлана Скворцова, Оксана Онопрієнко. ДВА видання на двох адресах.',
        f'// 2026 (Ранок): посторінково, сторінок {len(pages)}; розбиті на дві картинки — з підписами «7а», «7б»,',
        '//   уроки — зміст.html, розділи 5–8 — заголовки PDF. Сторінок 44, 83, 125, 139 (навчальні проєкти) немає.',
        f'//   Картинки в 2026/. Сверено: 0/0/0 vs {n} файлів.',
        f'// 2021: {len(old)} сторінок, картинки в 2021/ (з 22.12.2026). Картинки N.webp у корені — відповіді до 1-ї частини,',
        '//   залиті сюди помилково, сторінка їх більше не показує. Немає с. 41, 52, 76, 77, 79, 81–83, 89, 93, 97, 101, 105, 118, 128, 131.',
        f'//   Сверено: 0/0/0 vs {n21} файлів.',
        '// Згенеровано scripts/gdz/gen_skvortsova_zaika_mat4.py skvortsova-ch2.',
    ], {'author': 'Світлана Скворцова, Оксана Онопрієнко', 'publisher': 'Ранок', 'city': 'Київ • Харків', 'year': 2026,
        'program': 'НУШ', 'grif': 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 20.08.2025 № 1164)',
        'updatedAt': '2026-12-16'}, skv2, skv2_21, n, updated21='2026-12-22')


BOOKS = {'skvortsova': skvortsova, 'zaika-ch1': zaika_ch1, 'zaika-ch2': zaika_ch2, 'skvortsova-ch2': skvortsova_ch2}
# Запуск: без аргументів — усі книги; або назви: python3 gen_skvortsova_zaika_mat4.py skvortsova-ch2
# (зміст ч.1 Заїки/Скворцової вже може лежати не там — тоді запускати лише потрібну книгу).
for b in sys.argv[1:] or BOOKS:
    BOOKS[b]()
