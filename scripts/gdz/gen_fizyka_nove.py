# -*- coding: utf-8 -*-
# Нові книги 25.12.2026 (папка NOVE): фізика 7–11 (Бар'яхтар, Засєкіна) і математика 11 Істер.
# Джерело: <книга>/зміст.html (готово/<id>.html = кнопка) + <книга>/фото/<id>.webp.
#
# Фізика: h2 = розділ, h3 = частина, h4 = § або рубрика (лабораторна, самоперевірка); усі рубрики одного §
#   (Вправа, Дій, Дослідження, Інформація) ідуть одним рядком кнопок. Імена файлів не міняються (1.1, kz-1, sp1-2).
# Математика 11: «Частина» + «Розділ» = розділ сторінки, § = тема. Алгебра vpr-1-5 → 1.5 (пошук і #1.5
#   як у решти Істера), геометрія geo-1-5 → geo-1.5 (номери повторюють алгебру).
# Бар'яхтар 9: видання 2026 на основній адресі (картинки в 2026/), 2017 — …-baryahtar-2017/ (корінь папки, не чіпати).
#
# Запуск: python3 scripts/gdz/gen_fizyka_nove.py [--copy]
import sys, os, re, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zmist_lib import SAVE, REPO, text, js, check, meta_ts, items, TYPES

SRC = SAVE + '/NOVE' if os.path.isdir(SAVE + '/NOVE') else SAVE + '/готово'
UPDATED = '2026-12-25'
MON = 'Рекомендовано Міністерством освіти і науки України'
BAR = 'Віктор Бар’яхтар, Фаїна Божинова, Станіслав Довгий, Микола Кірюхін, Олена Кірюхіна'
BAR10 = 'В. Бар’яхтар, С. Довгий, Ф. Божинова, О. Кірюхіна'
Z = 'Тетяна Засєкіна, Максим Гвоздецький'
RANOK, OSVITA, ORION = ('Ранок', 'Харків'), ('Видавничий дім «Освіта»', 'Київ'), ('УОВЦ «Оріон»', 'Київ')
STD = 'Рівень стандарту'


def meta(author, pub, year, program, order):
    return {'author': author, 'publisher': pub[0], 'city': pub[1], 'year': year, 'program': program,
            'grif': MON + (f' (наказ МОН від {order})' if order else ''), 'updatedAt': UPDATED}


BOOKS = [  # папка, картинки, data-файл, meta (вихідні дані — титул/зворот титулу PDF)
    ("фізика 7 клас Бар'яхтар", '7-klas/gdz-fizyka-baryahtar', 'baryahtar-fizyka-7', meta(BAR, RANOK, 2024, 'НУШ', '05.02.2024 № 124')),
    ('фізика 7 клас Засєкіна', '7-klas/gdz-fizyka-zasekina', 'zasekina-fizyka-7', meta(Z, OSVITA, 2024, 'НУШ', '05.02.2024 № 124')),
    ("фізика 8 клас Бар'яхтар", '8-klas/gdz-fizyka-baryahtar', 'baryahtar-fizyka-8', meta(BAR, RANOK, 2025, 'НУШ', '21.02.2025 № 347')),
    ('фізика 8 клас Засєкіна', '8-klas/gdz-fizyka-zasekina', 'zasekina-fizyka-8', meta(Z, OSVITA, 2025, 'НУШ', '21.02.2025 № 347')),
    # у PDF Бар'яхтара 9 номера наказу немає — не вигадувати
    ("фізика 9 клас Бар'яхтар", '9-klas/gdz-fizyka-baryahtar/2026', 'baryahtar-fizyka-9', meta(BAR, RANOK, 2026, 'НУШ', '')),
    ('фізика 9 клас Засєкіна', '9-klas/gdz-fizyka-zasekina', 'zasekina-fizyka-9', meta(Z + ', Володимир Сіпій', OSVITA, 2026, 'НУШ', '27.01.2026 № 110')),
    ("фізика 10 клас Бар'яхтар", '10-klas/gdz-fizyka-baryahtar', 'baryahtar-fizyka-10', meta(BAR10, RANOK, 2018, STD, '31.05.2018 № 551')),
    ('фізика 10 клас Засєкіна', '10-klas/gdz-fizyka-zasekina', 'zasekina-fizyka-10', meta('Тетяна Засєкіна, Дмитро Засєкін', ORION, 2018, STD, '31.05.2018 № 551')),
    ('фізика 11 клас Засєкіна', '11-klas/gdz-fizyka-zasekina', 'zasekina-fizyka-11', meta('Тетяна Засєкіна, Дмитро Засєкін', ORION, 2019, STD, '12.04.2019 № 472')),
    ('математика 11 клас Істер', '11-klas/gdz-matematyka-ister', 'ister-matematyka-11', meta('Олександр Істер', ('Генеза', 'Київ'), 2019, STD, '12.04.2019 № 472')),
]


def label(i, lb):
    """Короткий підпис кнопки за префіксом id; None — підпис = id (1.1)."""
    if re.fullmatch(r'\d+\.\d+', i):
        assert lb == i, (i, lb)
        return None
    pre, nums = re.match(r'([a-z]+)', i).group(1), re.findall(r'\d+', i)
    if pre == 'kz':
        return 'Думай' if lb.startswith('Думай') else 'Пит.'
    if pre in ('dos', 'do'):
        return 'Досліджуй'
    if pre == 'ez':
        if len(nums) == 2:
            return f'Дослід {nums[1]}'
        return 'Дослід' if 'ослідження' in lb else 'Експ.'
    if pre in ('inf', 'oi'):
        return f'Інформація {nums[1]}' if len(nums) == 2 else 'Інформація'
    if pre == 'np':
        return 'Проєкт'
    if pre == 'ts':
        return 'Top Skills'
    if pre in ('sp', 'fb', 'fp', 'lr', 'er'):
        return f'№ {nums[-1]}'
    raise SystemExit(f'невідомий префікс {i}')


def fizyka(t):
    """[(розділ, частина, [(тема, [кнопка])])]"""
    out = []
    for m in re.finditer(r'<h2[^>]*>(.*?)</h2>|<h3[^>]*>(.*?)</h3>|<h4[^>]*>(.*?)</h4>|<p class="vprava">(.*?)</p>|<a [^>]*href="готово/([^"]+)\.html"[^>]*>(.*?)</a>', t, re.S):
        h2, h3, h4, vp, i, lb = m.groups()
        if h2 is not None:
            out.append([text(h2), [['', []]]])
        elif h3 is not None:
            out[-1][1].append([text(h3), []])
        elif h4 is not None:
            h4 = re.sub(r'<span.*?</span>', '', h4)  # лічильник «22/22»
            out[-1][1][-1][1].append([re.sub(r'\s*\(стор\. [\d–-]+\)$', '', text(h4)), []])
        elif i is not None:
            topic, lb, cap = out[-1][1][-1][1][-1], text(lb), label(i, text(lb))
            if i.startswith(('lr-', 'er-')):
                if topic[0].startswith('§'):       # лабораторна всередині § (Засєкіна 7, 8)
                    cap = 'Лаб. ' + cap
                elif not lb.startswith('№'):       # окремий блок: назву роботи — у заголовок
                    topic[0] += '. ' + lb
            topic[1].append(i if cap is None else (i, cap))
    return [(r, [(p, [(a, b) for a, b in ts]) for p, ts in ps if ts]) for r, ps in out]


def math11(t):
    out, part, ren = [], '', {}
    for m in re.finditer(r'<div class="(part|chapter)">(.*?)</div>|<h2[^>]*>(.*?)</h2>|<h3[^>]*>(.*?)</h3>|<a href="готово/([^"]+)\.html"[^>]*>(.*?)</a>', t, re.S):
        kind, d, h2, h3, i, lb = m.groups()
        if kind == 'part':
            part = {'Частина I.': 'Алгебра', 'Частина II': 'Геометрія'}[text(d)[:10]]
        elif kind:
            out.append((f'{part}. {text(d)}', [('', [])]))
        elif h2 is not None or h3 is not None:
            h = text(h2 if h2 is not None else h3)
            # тести й самостійні — згорнуті, щоб §§ не губились
            out[-1][1][0][1].append((h, [], '' if h.startswith('§') else 'collapsed'))
        else:
            pre, a, b = re.fullmatch(r'((?:geo-)?(?:vpr|test|dsr|zpz)?-?)(\d+)-(\d+)', i).groups()
            o = f'{a}.{b}' if pre == 'vpr-' else f'geo-{a}.{b}' if pre == 'geo-' else i
            ren[i] = o
            lb = text(lb)
            out[-1][1][0][1][-1][1].append(o if o == lb else (o, lb if '.' in lb else f'№ {lb}'))
    return out, ren


def sections(secs):
    L = ['export const sections: Section[] = [']
    for r, ps in secs:
        L += ['  {', f'    rozdil: {js(r)},', '    paragraphs: [']
        for p, ts in ps:
            L.append(f'      {{ title: {js(p)}, topics: [')
            for tp in ts:
                col = ' collapsed: true,' if len(tp) > 2 and tp[2] else ''
                L.append(f'        {{ title: {js(tp[0])},{col} numbers: [{items(tp[1])}] }},')
            L.append('      ] },')
        L += ['    ],', '  },']
    return L + ['];', '']


total = 0
for folder, img, name, mt in BOOKS:
    t = open(f'{SRC}/{folder}/зміст.html', encoding='utf-8').read().split('<body', 1)[1]
    secs, ren = math11(t) if 'математика' in folder else (fizyka(t), {})
    flat = [x[0] if isinstance(x, tuple) else x for _, ps in secs for _, ts in ps for tp in ts for x in tp[1]]
    empty = [tp[0] for _, ps in secs for _, ts in ps for tp in ts if not tp[1]]
    if empty:
        print('  теми без кнопок (прибрано):', empty)
        secs = [(r, [(p, [tp for tp in ts if tp[1]]) for p, ts in ps]) for r, ps in secs]
    photo, dst = f'{SRC}/{folder}/фото', f'{REPO}/public/images/{img}'
    src = [f[:-5] for f in os.listdir(photo) if f.endswith('.webp') and not f.startswith('._')]
    if '--copy' in sys.argv:
        os.makedirs(dst, exist_ok=True)
        for i in src:
            if not os.path.exists(f'{dst}/{ren.get(i, i)}.webp'):
                subprocess.run(['cp', '-c', f'{photo}/{i}.webp', f'{dst}/{ren.get(i, i)}.webp'], check=True)
    for i in src:
        assert os.path.getsize(f'{photo}/{i}.webp') == os.path.getsize(f'{dst}/{ren.get(i, i)}.webp'), (folder, i)
    n = check(flat, dst, folder)
    L = [f'// {folder[0].upper() + folder[1:]} {mt["year"]}. Картинки: /images/{img}/. Звірено: 0 missing / 0 extra / 0 dup vs {n} файлів.',
         '// Згенеровано scripts/gdz/gen_fizyka_nove.py — руками не правити.', '']
    L += meta_ts('meta', mt) + TYPES.split('const range')[0].rstrip().split('\n') + [''] + sections(secs)
    L += [f'export const exercisesCount = {n};', '']
    open(f'{REPO}/src/data/{name}.ts', 'w', encoding='utf-8').write('\n'.join(L))
    total += n
print('усього', total)
