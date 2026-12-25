# -*- coding: utf-8 -*-
# Книги, переведені 25.12.2026 з «кнопка = сторінка» на «кнопка = вправа» (папка «peredelat zmist»).
# Нумерація вправ на кожній сторінці (або в кожній темі) починається знову, тому id = «сторінка-номер».
#
# Джерело: <книга>/зміст за номерами.html (h2 = розділ, section = сторінка, <p> = тема, <a href="#P-nomer-N">)
#          + <книга>/фото-вправи/{storinka|stor}-P-{nomer|vprava}-N.webp.
# Картинки: public/images/<клас>/<slug>/<рік>-vpr/P-N.webp; рубрики — P-dopytlyvi, P-dyskusiia…
#   Нова підпапка обов'язкова: у <рік>/ лежать сторінкові картинки, і 136-2.webp там — «с. 136б», а не вправа 2
#   (картинки кешуються на рік). Старі сторінкові картинки не видаляти: їх уже знає Google.
# Дані: src/data/<name>-vpr.ts (sections, exercisesCount, pagesCount). Решта (meta, інше видання) — у старому data-файлі.
# Посилання #136 (сторінка) відкриває першу вправу сторінки — resolve() в ExerciseGallery.
#
# Запуск: python3 scripts/gdz/gen_po_vpravah.py [--copy]
import sys, os, re, glob, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zmist_lib import SAVE, REPO, text, js, check, TYPES

SRC = [d for d in glob.glob(SAVE + '/peredelat*') if os.path.isdir(d)]
SRC = SRC[0] if SRC else SAVE + '/готово'
BOOKS = [  # папка джерела, картинки, data-файл
    ('математика 2 клас Заїка', '2-klas/gdz-matematyka-zaika/2025-vpr', 'zaika-matematyka-2'),
    ('математика 2 клас Скворцова', '2-klas/gdz-matematyka-skvortsova/2025-vpr', 'skvortsova-matematyka-2'),
    ('математика 3 клас Скворцова частина 1', '3-klas/gdz-matematyka-skvortsova-ch1/2025-vpr', 'skvortsova-matematyka-3-ch1'),
    ('математика 3 клас Скворцова частина 2', '3-klas/gdz-matematyka-skvortsova-ch2/2025-vpr', 'skvortsova-matematyka-3-ch2'),
    ('укр мова 2 клас Пономарьова', '2-klas/gdz-ukr-mova-ponomareva/2025-vpr', 'ponomareva-ukr-mova-2'),
    ('укр мова 3 клас Пономарьова', '3-klas/gdz-ukr-mova-ponomareva/2025-vpr', 'ponomareva-ukr-mova-3'),
    ('укр мова 4 клас Большакова частина 1', '4-klas/gdz-ukr-mova-bolshakova-ch1/2026-vpr', 'bolshakova-ukr-mova-4-ch1'),
    ('укр мова 4 клас Большакова частина 2', '4-klas/gdz-ukr-mova-bolshakova-ch2/2026-vpr', 'bolshakova-ukr-mova-4-ch2'),
    ('укр мова 4 клас Пономарьова частина 1', '4-klas/gdz-ukr-mova-ponomareva/2026-vpr', 'ponomareva-ukr-mova-4'),
    ('укр мова 4 клас Пономарьова частина 2', '4-klas/gdz-ukr-mova-ponomareva-ch2/2026-vpr', 'ponomareva-ukr-mova-4-ch2'),
]
# Картинки, яких немає у змісті: (папка, id) → (підпис, id наступної кнопки)
EXTRA = {'математика 2 клас Заїка': [('4-maliunok', 'Малюнок', '4-nomer-1')]}


def out_id(i):
    return re.sub(r'^(\d+)-(?:nomer|vprava)-', r'\1-', i)


def parse(folder):
    t = open(f'{SRC}/{folder}/зміст за номерами.html', encoding='utf-8').read().split('<body', 1)[1]
    extra = {nxt: (i, lb) for i, lb, nxt in EXTRA.get(folder, [])}
    secs, n = [], 0
    for m in re.finditer(r'<h2>(.*?)</h2>|<section (?:id="s|data-p=")(\d+)">(.*?)</section>', t, re.S):
        if m.group(1) is not None:
            secs.append((re.sub(r'\s*\(с\.\s*[\d–-]+\)$', '', text(m.group(1))), []))
            continue
        page = m.group(2)
        for k in re.finditer(r'<p>(.*?)</p>|<a href="#([^"]+)"[^>]*>(.*?)</a>', m.group(3), re.S):
            ts = secs[-1][1]
            if k.group(1) is not None:
                th = text(k.group(1))
                if not ts or ts[-1][0] != th:
                    ts.append((th, []))
                continue
            i, lb = k.group(2), text(k.group(3))
            assert i.split('-')[0] == page, (folder, page, i)
            if i in extra:
                ts[-1][1].append((page, *extra.pop(i)))
            ts[-1][1].append((page, i, re.sub(r'^№ ', '', lb)))
            n += 1
    assert not extra
    return secs


def numbers(xs):
    """Номери однієї теми: p('5', [1, 2, …]) на кожну сторінку; число N = { file: '5-N', label: 'N' }."""
    out, cur = [], None
    for page, i, lb in xs:
        if page != cur:
            out.append((page, [])); cur = page
        o = out_id(i)
        out[-1][1].append(lb if o == f'{page}-{lb}' else '[%s, %s]' % (js(o.split('-', 1)[1]), js(lb)))
    return ', '.join(f'...p({pg}, [{", ".join(v)}])' for pg, v in out)


HELPER = '''/** Вправи однієї сторінки: число N → картинка «сторінка-N», пара → [ім'я після «сторінка-», підпис]. */
const p = (page: number, xs: (number | [string, string])[]): ExItem[] =>
  xs.map((x) =>
    Array.isArray(x) ? { file: `${page}-${x[0]}`, label: x[1] } : { file: `${page}-${x}`, label: String(x) }
  );
'''

UPDATED = '2026-12-25'
total = 0
for folder, img, name in BOOKS:
    secs, dst = parse(folder), f'{REPO}/public/images/{img}'
    ids = [i for _, ts in secs for _, xs in ts for _, i, _ in xs]
    photo = f'{SRC}/{folder}/фото-вправи'
    src = {re.sub(r'^stor(?:inka)?-', '', f[:-5]): f for f in os.listdir(photo) if f.endswith('.webp') and not f.startswith('._')}
    assert set(src) == set(ids) and len(ids) == len(set(ids)), (folder, sorted(set(src) ^ set(ids))[:9])
    if '--copy' in sys.argv:
        os.makedirs(dst, exist_ok=True)
        new = [(f, f'{dst}/{out_id(i)}.webp') for i, f in src.items() if not os.path.exists(f'{dst}/{out_id(i)}.webp')]
        for f, o in new:
            subprocess.run(['cp', '-c', f'{photo}/{f}', o], check=True)  # клон APFS: місця не займає
    for i, f in src.items():
        assert os.path.getsize(f'{photo}/{f}') == os.path.getsize(f'{dst}/{out_id(i)}.webp'), (folder, i)
    n = check([out_id(i) for i in ids], dst, folder)
    pages = [int(x) for _, ts in secs for _, xs in ts for x, _, _ in xs]
    assert pages == sorted(pages), folder
    L = [f'// {folder[0].upper() + folder[1:]} — відповіді до кожної вправи, згруповані за темами й сторінками.',
         f'// Картинки: /images/{img}/сторінка-номер.webp. Звірено: 0 missing / 0 extra / 0 dup vs {n} файлів.',
         '// Згенеровано scripts/gdz/gen_po_vpravah.py — руками не правити. meta та інше видання — у ' + name + '.ts.' if name != 'ponomareva-ukr-mova-4-ch2'
         else '// Згенеровано scripts/gdz/gen_po_vpravah.py — руками не правити.', '']
    L += TYPES.split('const range')[0].rstrip().split('\n') + ['', *HELPER.split('\n'), 'export const sections: Section[] = [']
    for r, ts in secs:
        L += ['  {', f'    rozdil: {js(r)},', "    paragraphs: [{ title: '', topics: ["]
        L += [f'      {{ title: {js(t)}, numbers: [{numbers(xs)}] }},' for t, xs in ts]
        L += ['    ] }],', '  },']
    L += ['];', '', f'export const exercisesCount = {n};', f'export const pagesCount = {len(set(pages))};', f"export const updatedAt = '{UPDATED}';", '']
    open(f'{REPO}/src/data/{name}-vpr.ts', 'w', encoding='utf-8').write('\n'.join(L))
    total += n
print('усього', total)
