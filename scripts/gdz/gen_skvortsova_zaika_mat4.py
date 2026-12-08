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
import sys, os, re, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from zmist_lib import SAVE, REPO, parse, check, meta_ts, sections_ts, flat_ids, TYPES

OLD_COMMIT = '494ff89'  # останній коміт зі старими сторінками


def old_list(book):
    src = subprocess.run(['git', '-C', REPO, 'show', f'{OLD_COMMIT}:src/pages/4-klas/gdz-matematyka-{book}-ch1/index.astro'],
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


def write(path, head, meta, secs, secs21, n26):
    L = head + ['']
    L += meta_ts('meta', meta)
    L += meta_ts('meta2021', {'author': meta['author'], 'year': 2021, 'program': 'НУШ'})
    L += TYPES.split('\n') + sections_ts('sections', secs) + sections_ts('sections2021', secs21)
    L += ['export const exercisesCount = countOf(sections);', 'export const exercisesCount2021 = countOf(sections2021);', '']
    open(path, 'w', encoding='utf-8').write('\n'.join(L))
    print('wrote', path)


GRIF = 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 27.01.2026 № 111)'
IMG = REPO + '/public/images/4-klas/gdz-matematyka-'

# ---------- Скворцова ----------
def skv_item(x):
    m = re.fullmatch(r'storinka-(\d+)(?:-(\d))?', x)
    assert m, x
    return int(m.group(1)) if not m.group(2) else (f'{m.group(1)}-{m.group(2)}', m.group(1) + 'аб'[int(m.group(2)) - 1])


SKV = SAVE + '/математика 4 клас Скворцова частина 1'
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
ZAI = SAVE + '/математика 4 клас Заїка частина 1'


def zai_item(x):
    if x.startswith('vprava-'):
        return int(x[7:])
    assert x.startswith('uspikhy-'), x
    return (x, 'У' + x[8:])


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
