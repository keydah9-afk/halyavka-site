# -*- coding: utf-8 -*-
# «Українська мова, 5 клас» — Олександра Глазова (НУШ, Видавничий дім «Освіта», 2022).
# ДВІ версії підручника на двох адресах — обидві 2022 року й з однаковою обкладинкою, тому розрізняємо
# їх НЕ за роком, а за кількістю вправ:
#   506 вправ, 240 с. — друкована (на звороті титулу: наказ МОН від 08.02.2022 № 140, «240 с.») →
#     основна адреса /5-klas/gdz-ukr-mova-glazova/, картинки 2022/.
#   562 вправи, 272 с. — рання електронна (без вихідних даних, зі словничками в кінці;
#     PDF: /Volumes/UNTITLED/учебники/5/5/у/5_ukrmova_glazova_2022.pdf) → /5-klas/gdz-ukr-mova-glazova-562/,
#     картинки в КОРЕНІ папки. Це відповіді, що стояли на сайті до 22.12.2026: 490 із 562 вправ.
#   Теми й їхній порядок однакові; номери вправ збігаються до № 77, далі розходяться (аж до 56).
#
# 506: структура зі зміст.html (h2 = розділ, p.sub = підрозділ, details/summary = § або «Розвиток мовлення»),
#   звірена з друкованим Змістом PDF. Імена: vprava-N → N; розбиті vprava-N-1 / vprava-N-2 → N («Nа») / N-2 («Nб»),
#   щоб старе посилання #N відкривало першу частину.
# 562: межі тем (OLD_START) — з текстового шару PDF 272 с.; назви беруться з тем 506, відмінні — в OLD_TITLES.
#
# Запуск: python3 scripts/gdz/gen_glazova_ukr5.py [--copy]
#   --copy — спершу перетиснути фото (cwebp q75, ширина та сама) у public/…/2022/; наявні файли не перезаписує.
import sys, os, re, html, subprocess
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(__file__))
from zmist_lib import SAVE, REPO, check, meta_ts, items, js, real_files, text, TYPES

SRC = SAVE + "/сделано/укр мова 5 клас Глазова"
IMG = REPO + "/public/images/5-klas/gdz-ukr-mova-glazova"
OUT = REPO + "/src/data/glazova-ukr-mova-5.ts"
META = {
    'author': 'Олександра Глазова',
    'publisher': 'Освіта',  # BookHero сам бере назву в лапки
    'city': 'Київ',
    'year': 2022,
    'program': 'НУШ',
    'grif': 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 08.02.2022 № 140)',
    'updatedAt': '2026-12-22',
}
META562 = {**META, 'grif': 'Рекомендовано Міністерством освіти і науки України'}  # номера наказу в PDF 272 с. немає

# Перша вправа кожної з 63 тем у версії на 562 вправи (порядок тем той самий, що й у версії на 506).
OLD_START = [1, 9, 16, 26, 32, 38, 46, 50, 57, 66, 78, 81, 89, 90, 94, 107, 108, 113, 125, 134, 146, 150, 160, 169,
             174, 187, 192, 199, 202, 207, 219, 224, 239, 250, 265, 272, 276, 301, 320, 345, 348, 359, 364, 382, 394,
             412, 419, 432, 434, 450, 451, 465, 466, 480, 492, 500, 509, 518, 525, 533, 539, 542, 551]
OLD_LAST = 562
OLD_TITLES = {  # перша вправа теми → назва, якщо вона відрізняється від версії на 506
    113: '§ 10. Основа слова і закінчення. Незмінні й змінні слова (повторення і поглиблення)',
    89: 'Розвиток мовлення. Докладний усний переказ розповідного тексту художнього стилю з елементами опису тварини, що містить синоніми та антоніми (за колективно складеним простим планом)',
    419: '§ 34. Види речень за метою висловлювання; за емоційним забарвленням: окличні і неокличні (повторення). Пунктуаційна помилка та її умовне позначення (практично)',
    518: '§ 41. Пряма мова. Діалог. Розділові знаки для оформлення прямої мови (зокрема діалогу)',
}


def parse_zmist():
    """[(розділ, [(підрозділ або '', [(тема, [N…])])])]"""
    zm = open(SRC + '/зміст.html', encoding='utf-8').read().split('<body', 1)[1]
    out = []
    pat = r'<h2[^>]*>(.*?)</h2>|<p class="sub"[^>]*>(.*?)</p>|<summary>(.*?)</summary>|href="готово/vprava-(\d+)\.html"'
    for m in re.finditer(pat, zm, re.S):
        if m[1] is not None:
            out.append((text(m[1]), [('', [])]))
        elif m[2] is not None:
            if not out[-1][1][-1][1]:
                out[-1][1].pop()
            out[-1][1].append((text(m[2]), []))
        elif m[3] is not None:
            t = re.sub(r'\s*<span class="cnt">.*?</span>', '', m[3], flags=re.S)
            out[-1][1][-1][1].append((text(t), []))
        else:
            out[-1][1][-1][1][-1][1].append(int(m[4]))
    return out


def new_id(x):
    n, part = re.fullmatch(r'vprava-(\d+)(?:-([1-9]))?', x).groups()
    return n if part in (None, '1') else f'{n}-{part}'


def photos():
    return sorted(f[:-5] for f in os.listdir(SRC + '/фото') if f.endswith('.webp') and not f.startswith('._'))


def copy_photos():
    dst = IMG + '/2022'
    os.makedirs(dst, exist_ok=True)

    def one(x):
        s, d = f'{SRC}/фото/{x}.webp', f'{dst}/{new_id(x)}.webp'
        if os.path.exists(d):
            return
        subprocess.run(['cwebp', '-quiet', '-q', '75', '-m', '6', '-sharp_yuv', s, '-o', d], check=True)

    with ThreadPoolExecutor(5) as ex:
        list(ex.map(one, photos()))
    size = lambda d, fs: sum(os.path.getsize(f'{d}/{f}.webp') for f in fs)
    a, b = size(SRC + '/фото', photos()), size(dst, real_files(dst))
    n = len(photos())
    print(f'{n} фото: було {a / 1e6:.0f} МБ ({a / n / 1e3:.0f} КБ), стало {b / 1e6:.0f} МБ ({b / n / 1e3:.0f} КБ)')


def sections_ts(name, secs):
    """Як у zmist_lib, але з підрозділами: вони йдуть заголовком параграфа (paragraphs[].title)."""
    L = [f'export const {name}: Section[] = [']
    for rname, subs in secs:
        L += ['  {', f'    rozdil: {js(rname)},', '    paragraphs: [']
        for sub, topics in subs:
            L.append(f'    {{ title: {js(sub)}, topics: [')
            L += [f'      {{ title: {js(t)}, numbers: [{items(xs)}] }},' for t, xs in topics]
            L.append('    ] },')
        L += ['    ],', '  },']
    return L + ['];', '']


def flat(secs):
    return [x[0] if isinstance(x, tuple) else str(x) for _, ss in secs for _, ts in ss for _, xs in ts for x in xs]


if '--copy' in sys.argv:
    copy_photos()

zm = parse_zmist()
nums = [n for _, ss in zm for _, ts in ss for _, xs in ts for n in xs]
assert nums == list(range(1, 507)), 'вправи 506 не наскрізні'

# ---------- 506 вправ ----------
parts = {}
for x in photos():
    n, p = re.fullmatch(r'vprava-(\d+)(?:-([1-9]))?', x).groups()
    parts.setdefault(int(n), []).append(int(p or 0))


def buttons(n):
    ps = sorted(parts[n])
    if ps == [0]:
        return [n]
    assert ps == list(range(1, len(ps) + 1)), f'вправа {n}: частини {ps}'
    return [(new_id(f'vprava-{n}-{p}'), f'{n}{"абвг"[p - 1]}') for p in ps]


new = [(r, [(s, [(t, [b for n in xs for b in buttons(n)]) for t, xs in ts]) for s, ts in ss]) for r, ss in zm]
n506 = check(flat(new), IMG + '/2022', 'Глазова 5 (506 вправ)')

# ---------- 562 вправи: кнопки = реальні файли в корені папки ----------
have = {int(x) for x in real_files(IMG)}
starts = iter(zip(OLD_START, OLD_START[1:] + [OLD_LAST + 1]))
old = []
for r, ss in zm:
    old.append((r, []))
    for s, ts in ss:
        old[-1][1].append((s, []))
        for t, _ in ts:
            a, b = next(starts)
            xs = [n for n in range(a, b) if n in have]
            if xs:
                old[-1][1][-1][1].append((OLD_TITLES.get(a, t), xs))
            else:
                print(f'562: тема без жодної відповіді — {t} ({a}–{b - 1})')
assert next(starts, None) is None
n562 = check(flat(old), IMG, 'Глазова 5 (562 вправи)')

L = [
    '// Дані книги «Українська мова, 5 клас» — Олександра Глазова (НУШ, Видавничий дім «Освіта», Київ, 2022).',
    '// ДВІ версії підручника 2022 року на двох адресах (з 22.12.2026, плашка EditionSwitch):',
    '//   506 вправ, 240 с. — /5-klas/gdz-ukr-mova-glazova/: структура — зміст.html, картинки в підпапці 2022/.',
    f'//   Сверено: 0 missing / 0 extra / 0 dup vs {n506} файлів.',
    '//   562 вправи, 272 с. — /5-klas/gdz-ukr-mova-glazova-562/: відповіді, що стояли на сайті до 22.12.2026,',
    f'//   картинки в корені папки. Сверено: 0/0/0 vs {n562} файлів.',
    '// Згенеровано scripts/gdz/gen_glazova_ukr5.py — руками не правити.',
    '',
]
L += meta_ts('meta', META) + meta_ts('meta562', META562)
L += TYPES.split('\n') + sections_ts('sections', new) + sections_ts('sections562', old)
L += ['// Кількість ВПРАВ, а не картинок: розбиті «Nа»/«Nб» рахуються як одна.',
      f'export const exercisesCount = {len(nums)};', 'export const exercisesCount562 = countOf(sections562);', '']
open(OUT, 'w', encoding='utf-8').write('\n'.join(L))
print('wrote', OUT)
