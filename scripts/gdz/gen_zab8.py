# -*- coding: utf-8 -*-
# «Українська мова, 8 клас» — Олександр Заболотний, Віктор Заболотний (Генеза, 2025).
# Нові картинки (22.12.2026) лежать у підпапці 2025/; старі (583 + 18 рубрик у корені папки) не чіпаємо:
# картинки віддаються з кешем на рік, тож під старою адресою відвідувач бачив би стару.
# Видання те саме, номери й сторінки рубрик не змінились.
#
# Імена: фото/vprava-N.webp → 2025/N.webp; розбиті vprava-N-1/-2/… → N, N-2, N-3… («Nа», «Nб», «Nв»…),
# тож старе посилання #N відкриває початок тієї самої вправи. Рубрики лишаються в тих самих підпапках
# (proekt/proekt-stor-7 тощо), розбиті — за тим самим правилом: proekt-stor-7, proekt-stor-7-2.
# Розділи, підрозділи (p.sub) і § — прямо зі зміст.html; межі всіх 47 § звірено з PDF.
#
# Запуск: python3 scripts/gdz/gen_zab8.py [--copy]
#   --copy — спершу скопіювати картинки з «файлы/сделано/…/фото» у public (наявні не перезаписує).
import sys, os, re, shutil
sys.path.insert(0, os.path.dirname(__file__))
from zmist_lib import SAVE, REPO, text, js, items, meta_ts, TYPES

SRC = SAVE + '/сделано/укр мова 8 клас Заболотний'
IMG = REPO + '/public/images/8-klas/gdz-ukr-mova-zabolotnyi/2025'
OUT = REPO + '/src/data/zabolotnyi-ukr-mova-8.ts'
LAST = 583
# рубрики: тека (вона ж початок імені файла) → скільки сторінок у підручнику (звірено з PDF)
RUBRICS = {'proekt': 6, 'kultura-movlennya': 5, 'moya-storinka': 8, 'i-take-buvaye': 2}
LETTERS = 'абвгд'


def target(name):
    """ім'я з «фото» → (id кнопки без частини, номер частини або 0)"""
    m = re.fullmatch(r'vprava-(\d+)(?:-(\d+))?', name)
    if m:
        return m[1], int(m[2] or 0)
    m = re.fullmatch(r'((' + '|'.join(RUBRICS) + r')-stor-\d+)(?:-(\d+))?', name)
    assert m, f'невідоме ім’я картинки: {name}'
    return f'{m[2]}/{m[1]}', int(m[3] or 0)


def out_id(base, part):
    return base if part < 2 else f'{base}-{part}'


parts = {}  # id → [номери частин]
photos = sorted(f[:-5] for f in os.listdir(SRC + '/фото') if f.endswith('.webp') and not f.startswith('._'))
for f in photos:
    base, part = target(f)
    parts.setdefault(base, []).append(part)
for base, ps in parts.items():
    ps.sort()
    assert ps == [0] or (len(ps) > 1 and ps == list(range(1, len(ps) + 1))), f'{base}: частини {ps}'

if '--copy' in sys.argv:
    n = 0
    for f in photos:
        dst = f'{IMG}/{out_id(*target(f))}.webp'
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        if not os.path.exists(dst):
            shutil.copy2(f'{SRC}/фото/{f}.webp', dst)
            n += 1
    print(f'скопійовано {n} картинок у {IMG}')


def buttons(base, label):
    """Кнопки одного завдання: число / пара (файл, підпис) / кілька пар для розбитого."""
    ps = parts[base]
    if ps == [0]:
        return [int(base)] if base.isdigit() else [(base, label)]
    return [(out_id(base, p), f'{label}{LETTERS[p - 1]}') for p in ps]


# зміст.html: h2 = розділ, p.sub = підрозділ, details/summary = § (або рубрика), a = кнопка
body = open(SRC + '/зміст.html', encoding='utf-8').read().split('<body', 1)[1]
secs, ids = [], []  # secs: [(розділ, [(підрозділ, [(тема, [item…], згорнуто)])])]
for m in re.finditer(r'<h2>(.*?)</h2>|<(?:p|div) class="sub">(.*?)</(?:p|div)>|<summary>(.*?)</summary>|<a [^>]*href="готово/([^"]+)\.html"', body, re.S):
    h2, sub, summ, href = m.groups()
    if h2 is not None:
        secs.append((text(h2), [('', [])]))
    elif sub is not None:
        paras = secs[-1][1]
        if paras == [('', [])]:
            paras.pop()
        paras.append((text(sub), []))
    elif summ is not None:
        t = re.sub(r'\s*<span class="cnt">.*?</span>', '', summ, flags=re.S)
        t = re.sub(r'^Вступ\.\s*', '', text(t))
        secs[-1][1][-1][1].append((t, [], secs[-1][0].startswith('Рубрики')))
    else:
        base = target(href.rsplit('/', 1)[-1])[0]
        ids.append(base)
        label = base if base.isdigit() else 'Стор. ' + base.rsplit('-', 1)[1]
        secs[-1][1][-1][1][-1][1].extend(buttons(base, label))

# ——— обов'язкова звірка ———
nums = [int(x) for x in ids if x.isdigit()]
assert nums == list(range(1, LAST + 1)), 'вправи: пропуск або не по порядку'
for k, n in RUBRICS.items():
    got = [x for x in ids if x.startswith(k + '/')]
    assert len(got) == n, f'{k}: {len(got)} ≠ {n}'
flat = [x[0] if isinstance(x, tuple) else str(x) for _, ps in secs for _, ts in ps for _, xs, _ in ts for x in xs]
real = {os.path.relpath(os.path.join(d, f), IMG)[:-5] for d, _, fs in os.walk(IMG) for f in fs if f.endswith('.webp') and not f.startswith('._')}
miss, extra, dups = sorted(real - set(flat)), sorted(set(flat) - real), len(flat) - len(set(flat))
print(f'вправ {len(nums)} | рубрик {len(ids) - len(nums)} | кнопок {len(flat)} | файлів {len(real)} | missing {miss} | extra {extra} | dup {dups}')
assert not miss and not extra and not dups, 'звірка не зійшлась'

L = [
    '// Дані книги «Українська мова, 8 клас» — Олександр Заболотний, Віктор Заболотний (НУШ, Генеза, Київ, 2025).',
    f'// Наскрізні вправи 1..{LAST} (без дір) + {len(ids) - len(nums)} рубрика; розділи й § — зміст.html, межі § звірено з PDF.',
    '// Картинки в 2025/ (22.12.2026). Довгі розв’язки розбиті: N = «Nа», N-2 = «Nб»… — старі #N відкривають ту саму вправу.',
    '// Попередні картинки цього ж видання лежать у корені папки, сторінка їх більше не показує.',
    f'// Згенеровано scripts/gdz/gen_zab8.py. Сверено: 0 missing / 0 extra / 0 dup vs {len(real)} файлів.',
    '',
]
L += meta_ts('meta', {
    'author': 'Олександр Заболотний, Віктор Заболотний', 'publisher': 'Генеза', 'city': 'Київ', 'year': 2025,
    'program': 'НУШ', 'grif': 'Рекомендовано Міністерством освіти і науки України', 'updatedAt': '2026-12-22',
})
L += TYPES.split('\nconst countOf')[0].split('\n') + ['', 'export const sections: Section[] = [']
for r, ps in secs:
    L += ['  {', f'    rozdil: {js(r)},', '    paragraphs: [']
    for p, ts in ps:
        L.append(f'    {{ title: {js(p)}, topics: [')
        for t, xs, col in ts:
            L.append(f"      {{ title: {js(t)},{' collapsed: true,' if col else ''} numbers: [{items(xs)}] }},")
        L.append('    ] },')
    L += ['    ],', '  },']
L += ['];', '', '// Завдань у книзі (вправи + рубрики) — для факту в BookHero; кнопок більше, бо довгі розв’язки розбиті.',
      f'export const exercisesCount = {len(ids)};', '']
open(OUT, 'w', encoding='utf-8').write('\n'.join(L))
print('wrote', OUT)
