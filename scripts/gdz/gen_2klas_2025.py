# -*- coding: utf-8 -*-
# 2 клас, видання 2025 (01.01.2027): 14 папок — математика Гісь, Козак, Логачевська; укр мова Іщенко, Большакова,
# Вашуленко, Захарійчук, Кравцова, Наумчук, Остапенко (де є дві частини — дві сторінки ch1/ch2).
# Джерело: <книга>/зміст.html (h2 = розділ, summary = тема, <a href="#id">) + <книга>/фото/{stor|storinka|vprava}-<id>.webp.
# Картинки: public/images/2-klas/<slug>/2025/. Корінь <slug>/ вільний для видання 2019.
#
# Імена: нумерація на кожній сторінці своя → 10-nomer-3 → 10-3 (paged). 92-nomer-2-2 = друга вправа № 2 на с. 92 → 92-2-2.
#   Захарійчук і Кравцова — наскрізні номери (17). «Мої навчальні досягнення» Захарійчук: 24-1 (урок 24, № 1) → dos-24-1.
# УВАГА: у папках Большакової PDF переплутані місцями (у «частина 1» лежить PDF частини 2), зміст і картинки — правильні.
#
# Запуск: python3 scripts/gdz/gen_2klas_2025.py [--copy]
import sys, os, re, glob, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zmist_lib import SAVE, REPO, text, js, check, meta_ts, items, TYPES

UPDATED = '2027-01-01'
MON = 'Рекомендовано Міністерством освіти і науки України'
N22, N25, N345 = '07.01.2025 № 22', '07.01.2025 № 25', '21.02.2025 № 345'
PIP, LIT, RAN = ('Підручники і посібники', 'Тернопіль'), ('Літера ЛТД', 'Київ'), ('Ранок', 'Харків')
ISH = 'Олена Іщенко, Андрій Іщенко, Світлана Логачевська'

BOOKS = [  # папка, slug, data-файл, автори, видавництво, наказ (вихідні дані PDF; у «Ранку» номера наказу в PDF немає)
    ('математика 2 клас Гісь', 'gdz-matematyka-gis', 'gis-matematyka-2', 'Ольга Гісь, Ірина Філяк', RAN, None),
    ('математика 2 клас Козак', 'gdz-matematyka-kozak', 'kozak-matematyka-2', 'Мирослава Козак, Ольга Корчевська', PIP, N22),
    ('математика 2 клас Логачевська', 'gdz-matematyka-logachevska', 'logachevska-matematyka-2', 'Світлана Логачевська, Оксана Ларіна, Людмила Паук', LIT, N25),
    ('укр мова 2 клас Іщенко частина 1', 'gdz-ukr-mova-ishchenko-ch1', 'ishchenko-ukr-mova-2-ch1', ISH, LIT, N25),
    ('укр мова 2 клас Іщенко частина 2', 'gdz-ukr-mova-ishchenko-ch2', 'ishchenko-ukr-mova-2-ch2', ISH, LIT, N25),
    ('укр мова 2 клас Большакова частина 1', 'gdz-ukr-mova-bolshakova-ch1', 'bolshakova-ukr-mova-2-ch1', 'Інна Большакова', RAN, None),
    ('укр мова 2 клас Большакова частина 2', 'gdz-ukr-mova-bolshakova-ch2', 'bolshakova-ukr-mova-2-ch2', 'Інна Большакова', RAN, None),
    ('укр мова 2 клас Вашуленко', 'gdz-ukr-mova-vashulenko', 'vashulenko-ukr-mova-2', 'Микола Вашуленко, Світлана Дубовик', ('Видавничий дім «Освіта»', 'Київ'), N345),
    ('укр мова 2 клас Захарійчук', 'gdz-ukr-mova-zahariychuk', 'zahariychuk-ukr-mova-2', 'Мар’яна Захарійчук', ('Грамота', 'Київ'), N345),
    ('укр мова 2 клас Кравцова', 'gdz-ukr-mova-kravtsova', 'kravtsova-ukr-mova-2', 'Надія Кравцова, Ольга Придаток', PIP, N345),
    ('укр мова 2 клас Наумчук частина 1', 'gdz-ukr-mova-naumchuk-ch1', 'naumchuk-ukr-mova-2-ch1', 'Володимир Наумчук, Марія Наумчук', ('Астон', 'Тернопіль'), N345),
    ('укр мова 2 клас Наумчук частина 2', 'gdz-ukr-mova-naumchuk-ch2', 'naumchuk-ukr-mova-2-ch2', 'Володимир Наумчук, Марія Наумчук', ('Астон', 'Тернопіль'), N345),
    ('укр мова 2 клас Остапенко частина 1', 'gdz-ukr-mova-ostapenko-ch1', 'ostapenko-ukr-mova-2-ch1', 'Ганна Остапенко', ('Світич', 'Київ'), N22),
    ('укр мова 2 клас Остапенко частина 2', 'gdz-ukr-mova-ostapenko-ch2', 'ostapenko-ukr-mova-2-ch2', 'Ганна Остапенко', ('Світич', 'Київ'), N22),
]

HELPER = '''/** Вправи однієї сторінки: число N → картинка «сторінка-N», пара → [ім'я після «сторінка-», підпис]. */
const p = (page: number, xs: (number | [string, string])[]): ExItem[] =>
  xs.map((x) =>
    Array.isArray(x) ? { file: `${page}-${x[0]}`, label: x[1] } : { file: `${page}-${x}`, label: String(x) }
  );
'''


def paged_numbers(xs):
    out, cur = [], None
    for i, lb in xs:
        page, rest = i.split('-', 1)
        if page != cur:
            out.append((page, [])); cur = page
        out[-1][1].append(lb if rest == lb else f'[{js(rest)}, {js(lb)}]')
    return ', '.join(f'...p({pg}, [{", ".join(v)}])' for pg, v in out)


total = 0
for folder, slug, name, author, pub, order in BOOKS:
    src = [d for d in glob.glob(f'{SAVE}/{folder}') + glob.glob(f'{SAVE}/*/{folder}') if os.path.isdir(d + '/фото')]
    assert len(src) == 1, (folder, src)
    src, img = src[0], f'2-klas/{slug}/2025'
    body = open(src + '/зміст.html', encoding='utf-8').read().split('<body', 1)[1].split('</main>', 1)[0]
    paged = 'data-p="' in body
    secs, ren = [], {}
    for m in re.finditer(r'<h2>(.*?)</h2>|<summary>(.*?)</summary>|<a href="#([^"]+)"[^>]*>(.*?)</a>', body, re.S):
        h2, th, i, lb = m.groups()
        if h2 is not None:
            secs.append((text(re.sub(r'<span>.*?</span>', '', h2, flags=re.S)), []))
        elif th is not None:
            secs[-1][1].append([text(th).replace('\xa0', ' '), []])
        else:
            lb, d = text(lb), re.fullmatch(r'(\d+)-(\d+)', i)
            if paged:
                new = re.sub(r'^(\d+)-nomer-', r'\1-', i)
            elif d:
                new, lb, t = f'dos-{i}', f'№ {lb}', secs[-1][1][-1]
                if not t[1]:
                    t[0] += f' · урок {d[1]}'
            else:
                new = i
                assert i == lb, (folder, i, lb)
            ren[('dosiahnennia-' if d and not paged else '') + i] = new
            secs[-1][1][-1][1].append((new, lb))
    assert len(set(ren.values())) == len(ren) and all(ts and all(t[1] for t in ts) for _, ts in secs), folder
    photo, dst = src + '/фото', f'{REPO}/public/images/{img}'
    files = {re.sub(r'^(?:stor(?:inka)?|vprava)-', '', f[:-5]): f for f in os.listdir(photo) if f.endswith('.webp') and not f.startswith('._')}
    assert set(files) == set(ren), (folder, sorted(set(files) ^ set(ren))[:9])
    if '--copy' in sys.argv:
        os.makedirs(dst, exist_ok=True)
        for i, f in files.items():
            if not os.path.exists(f'{dst}/{ren[i]}.webp'):
                subprocess.run(['cp', '-c', f'{photo}/{f}', f'{dst}/{ren[i]}.webp'], check=True)  # клон APFS
    for i, f in files.items():
        assert os.path.getsize(f'{photo}/{f}') == os.path.getsize(f'{dst}/{ren[i]}.webp'), (folder, i)
    flat = [i for _, ts in secs for _, xs in ts for i, _ in xs]
    n = check(flat, dst, name)
    if paged:
        pages = [int(i.split('-')[0]) for i in flat]
        assert pages == sorted(pages), folder
    L = [f'// {folder[0].upper() + folder[1:]}, 2025. Картинки: /images/{img}/. Звірено: 0 missing / 0 extra / 0 dup vs {n} файлів.',
         '// Згенеровано scripts/gdz/gen_2klas_2025.py — руками не правити.', '']
    L += meta_ts('meta', {'author': author, 'publisher': pub[0], 'city': pub[1], 'year': 2025, 'program': 'НУШ',
                          'grif': MON + (f' (наказ МОН від {order})' if order else ''), 'updatedAt': UPDATED})
    L += (TYPES.split('const countOf')[0] if not paged else TYPES.split('const range')[0]).rstrip().split('\n') + ['']
    L += (HELPER.split('\n') if paged else []) + ['export const sections: Section[] = [']
    for r, ts in secs:
        L += ['  {', f'    rozdil: {js(r)},', "    paragraphs: [{ title: '', topics: ["]
        L += [f'      {{ title: {js(t)}, numbers: [%s] }},' % (paged_numbers(xs) if paged else
              items([int(i) if i.isdigit() else (i, lb) for i, lb in xs])) for t, xs in ts]
        L += ['    ] }],', '  },']
    L += ['];', '', f'export const exercisesCount = {n};', '']
    open(f'{REPO}/src/data/{name}.ts', 'w', encoding='utf-8').write('\n'.join(L))
    total += n
print('усього', total)
