# -*- coding: utf-8 -*-
# Хімія 7–11 (27.12.2026): Григорович 7, 9, 10, 11; Ярошенко 7–11; Савчин 10, 11.
# Джерело: <книга>/зміст.html (h2 = розділ, h4 = §, <div class="grid"> з <span class="rub"> = рубрика) + <книга>/фото/<id>.webp.
# Хімія 8 Григорович — НЕ тут: її картинки й дані йдуть з ../himiya.halyavka.net.
# УВАГА: папка «хімія 8 клас Григорович» насправді з Ярошенко 2025 (так підписані PDF, зміст і самі картинки).
#
# Імена: Григорович — наскрізні номери (300), не міняються. Ярошенко і Савчин нумерують завдання в кожному § заново:
#   5-3 → 5.3 (пошук, #5.3 і підпис «Завдання 5.3», як у фізики). «Знаємо, розуміємо» повторює ті самі номери → zr-5.3.
#   Варіанти практичних (pr…, v…) і вступне повторення (0-4) — підпис «№ 4». Зірочка складних завдань у підпис не йде.
#
# Запуск: python3 scripts/gdz/gen_himiya.py [--copy]
import sys, os, re, glob, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zmist_lib import SAVE, REPO, text, js, check, meta_ts, items, TYPES

UPDATED = '2026-12-27'
MON = 'Рекомендовано Міністерством освіти і науки України'
RANOK, ORION, GRAMOTA = ('Ранок', 'Харків'), ('УОВЦ «Оріон»', 'Київ'), ('Грамота', 'Київ')
STD, NUSH = 'Рівень стандарту', 'НУШ'
G2, Y2 = 'Олексій Григорович, Олександр Недоруб', 'Ольга Ярошенко, Тетяна Коршевнюк'
G, Y, S = 'Олексій Григорович', 'Ольга Ярошенко', 'Марія Савчин'
ORD = {7: '05.02.2024 № 124', 8: '21.02.2025 № 347', 9: '27.01.2026 № 110', 10: '11.10.2018 № 1085', 11: '12.04.2019 № 472'}

BOOKS = [  # папка, клас, slug, автори, видавництво, рік, програма (вихідні дані — зворот титулу PDF)
    ('хімія 7 клас Григорович', 7, 'grygorovych', G2, RANOK, 2024, NUSH),
    ('хімія 7 клас Ярошенко', 7, 'yaroshenko', Y2, ORION, 2024, NUSH),
    ('хімія 8 клас Григорович', 8, 'yaroshenko', Y2, ORION, 2025, NUSH),
    ('хімія 9 клас Григорович', 9, 'grygorovych', G2, RANOK, 2026, NUSH),
    ('хімія 9 клас Ярошенко', 9, 'yaroshenko', Y2, ORION, 2026, NUSH),
    ('хімія 10 клас Григорович', 10, 'grygorovych', G, RANOK, 2018, STD),
    ('хімія 10 клас Савчин', 10, 'savchyn', S, GRAMOTA, 2018, STD),
    ('хімія 10 клас Ярошенко', 10, 'yaroshenko', Y, ORION, 2018, STD),
    ('хімія 11 клас Григорович', 11, 'grygorovych', G, RANOK, 2019, STD),
    ('хімія 11 клас Савчин', 11, 'savchyn', S, GRAMOTA, 2019, STD),
    ('хімія 11 клас Ярошенко', 11, 'yaroshenko', Y, ORION, 2019, STD),
]


def item(i, lb):
    """(новий id, підпис)"""
    lb = lb.rstrip('*').strip()
    m = re.fullmatch(r'(zr-)?(\d+)-(\d+)', i)
    if m:
        assert m[3] == lb, (i, lb)
        new = f'{m[1] or ""}{m[2]}.{m[3]}'
        return new, f'№ {lb}' if m[1] or m[2] == '0' else new
    if re.fullmatch(r'\d+', i):
        assert i == lb, (i, lb)
        return i, i
    return i, f'№ {lb}' if lb.isdigit() else lb


def parse(t):
    out, ren, h4, short, rub = [], {}, '', '', ''
    for m in re.finditer(r'<h2[^>]*>(.*?)</h2>|<h4[^>]*>(.*?)</h4>|(<div class="grid">)(?:\s*<span class="rub">(.*?)</span>)?|<a [^>]*href="готово/([^"]+)\.html"[^>]*>(.*?)</a>', t, re.S):
        h2, h, grid, r, i, lb = m.groups()
        if h2 is not None:
            out.append((text(h2), [])); h4 = ''
        elif h is not None:
            h4 = text(re.sub(r'<span.*?</span>', '', h, flags=re.S)); fresh = True
        elif grid:
            r = text(r or '')
            if h4 and not fresh:  # друга рубрика того самого §: коротко «§ 9 · Застосовуємо»
                s = re.match(r'§ \d+|Практична робота|Повторення', h4)
                assert s, h4      # без рубрики — «Проєкт» після варіантів (Савчин 11, § 40)
                out[-1][1].append((f'{s[0]} · {r or "Проєкт"}', []))
            else:
                out[-1][1].append((h4 + (f' · {r}' if r else ''), []))
            fresh = False
        else:
            new, cap = item(i, text(lb)); ren[i] = new
            out[-1][1][-1][1].append(new if cap == new else (new, cap))
    return out, ren


total = 0
for folder, klas, slug, author, pub, year, program in BOOKS:
    src = [d for d in glob.glob(SAVE + '/' + folder) + glob.glob(SAVE + '/*/' + folder) if os.path.isdir(d + '/фото')]
    assert len(src) == 1, (folder, src)
    src, img, name = src[0], f'{klas}-klas/gdz-himiya-{slug}', f'{slug}-himiya-{klas}'
    secs, ren = parse(open(src + '/зміст.html', encoding='utf-8').read().split('<body', 1)[1])
    assert len(set(ren.values())) == len(ren), folder
    empty = [tp[0] for _, ts in secs for tp in ts if not tp[1]]
    assert not empty, empty
    photo, dst = src + '/фото', f'{REPO}/public/images/{img}'
    files = [f[:-5] for f in os.listdir(photo) if f.endswith('.webp') and not f.startswith('._')]
    if '--copy' in sys.argv:
        os.makedirs(dst, exist_ok=True)
        for i in files:
            if not os.path.exists(f'{dst}/{ren[i]}.webp'):
                subprocess.run(['cp', '-c', f'{photo}/{i}.webp', f'{dst}/{ren[i]}.webp'], check=True)
    for i in files:
        assert os.path.getsize(f'{photo}/{i}.webp') == os.path.getsize(f'{dst}/{ren[i]}.webp'), (folder, i)
    n = check([x[0] if isinstance(x, tuple) else x for _, ts in secs for tp in ts for x in tp[1]], dst, name)
    L = [f'// Хімія {klas} клас, {author}, {year}. Картинки: /images/{img}/. Звірено: 0 missing / 0 extra / 0 dup vs {n} файлів.',
         '// Згенеровано scripts/gdz/gen_himiya.py — руками не правити.', '']
    L += meta_ts('meta', {'author': author, 'publisher': pub[0], 'city': pub[1], 'year': year, 'program': program,
                          'grif': f'{MON} (наказ МОН від {ORD[klas]})', 'updatedAt': UPDATED})
    L += TYPES.split('const range')[0].rstrip().split('\n') + ['', 'export const sections: Section[] = [']
    for r, ts in secs:
        L += ['  {', f'    rozdil: {js(r)},', '    paragraphs: [', "      { title: '', topics: ["]
        L += [f'        {{ title: {js(tt)}, numbers: [{items(xs)}] }},' for tt, xs in ts]
        L += ['      ] },', '    ],', '  },']
    L += ['];', '', f'export const exercisesCount = {n};', '']
    open(f'{REPO}/src/data/{name}.ts', 'w', encoding='utf-8').write('\n'.join(L))
    total += n
print('усього', total)
