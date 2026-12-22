# -*- coding: utf-8 -*-
# Математика 2 клас, видання 2025 — Заїка («Підручники і посібники») і Скворцова («Ранок»).
# Обидві книги — цілий підручник (не частини), посторінкові, одне видання на адресу.
#
# Картинки: public/images/2-klas/<slug>/2025/. Сторінка, розбита у джерелі на дві картинки
#   (storinka-N-1 / storinka-N-2), лягає як N.webp («Nа») + N-2.webp («Nб»): ExerciseGallery шукає
#   #N і номер у пошуку за точним іменем файлу, тож з іменами N-1/N-2 адреса #N не відкривалась би.
# Розділи — h2 зміст.html (= заголовки PDF), теми — title кнопок зміст.html без «(вправи …)».
#   Заїка, с. 46–60: у зміст.html тем немає («… — с. 46») — взято з шапок сторінок PDF (ZAIKA_TITLES).
#
# Запуск: python3 scripts/gdz/gen_zaika_skvortsova_mat2.py [--copy] [zaika|skvortsova]
#   --copy — спершу скопіювати картинки з «сделано» (наявні файли не перезаписуються).
import sys, os, re, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from zmist_lib import SAVE, REPO, text, check, meta_ts, sections_ts, flat_ids, TYPES

IMG = REPO + '/public/images/2-klas/gdz-matematyka-'
PDF_YEAR = 2025
UPDATED = '2026-12-22'

ZAIKA_TITLES = {
    46: 'Додавання чисел виду 9 + а',
    47: 'Додавання чисел виду 8 + а',
    48: 'Додавання чисел виду 7 + а',
    49: 'Обчислення значень виразів',
    50: 'Додавання чисел виду 6 + а, 5 + а',
    51: 'Додавання чисел виду 4 + а, 3 + а, 2 + а',
    52: 'Кут. Прямий кут',
    53: 'Побудова прямого кута',
    54: 'Таблиця Піфагора (додавання і віднімання)',
    55: 'Розв’язування задач',
    56: 'Розв’язування задач',
    57: 'Повільно, швидко. Віднімання чисел виду 11 – а',
    58: 'Віднімання чисел виду 12 – а',
    59: 'Віднімання чисел виду 13 – а',
    60: 'Віднімання чисел виду 14 – а',
}
# у зміст.html після крапки мала літера
SKV_TITLES = {29: 'Додаємо суму до числа. Віднімаємо суму від числа'}


def source(name):
    for d in ('/сделано/', '/готово/', '/'):
        if os.path.isfile(SAVE + d + name + '/зміст.html'):
            return SAVE + d + name
    raise SystemExit('немає папки: ' + name)


def parse(zm_path, titles):
    """[(розділ, [(тема, [сторінка…])])]; сусідні сторінки з однаковою темою зливаються."""
    zm = open(zm_path, encoding='utf-8').read().split('<body', 1)[1]
    out = []
    for m in re.finditer(r'<h2[^>]*>(.*?)</h2>|<a href="готово/storinka-(\d+)\.html"[^>]*title="([^"]*)"', zm, re.S):
        if m.group(1) is not None:
            out.append((text(m.group(1)), []))
            continue
        p = int(m.group(2))
        t = titles.get(p) or re.sub(r'\s*(\(вправ[иа] [\d–-]+\)|— вправ[иа] [\d–-]+)$', '', text(m.group(3)))
        assert 'с. %d' % p not in t and 'вправ' not in t, (p, t)
        ts = out[-1][1]
        if ts and ts[-1][0] == t:
            ts[-1][1].append(p)
        else:
            ts.append((t, [p]))
    return out


def book(slug, folder, first, last, titles, rozdily, head, meta, copy):
    src = source(folder)
    photo = src + '/фото'
    names = {f for f in os.listdir(photo) if f.endswith('.webp') and not f.startswith('._')}
    zm = parse(src + '/зміст.html', titles)
    pages = [p for _, ts in zm for _, ps in ts for p in ps]
    assert pages == list(range(first, last + 1)), 'пропуски або порядок сторінок'
    assert [r for r, _ in zm] == rozdily, 'розділи не збігаються з PDF'
    dst = f'{IMG}{slug}/{PDF_YEAR}'
    plan, secs, split = {}, [], 0
    for r, ts in zm:
        out = []
        for t, ps in ts:
            xs = []
            for p in ps:
                one, a, b = f'storinka-{p}.webp', f'storinka-{p}-1.webp', f'storinka-{p}-2.webp'
                if one in names:
                    assert a not in names and b not in names, p
                    plan[one] = f'{p}.webp'
                    xs.append(p)
                else:
                    plan[a], plan[b] = f'{p}.webp', f'{p}-2.webp'
                    xs += [(str(p), f'{p}а'), (f'{p}-2', f'{p}б')]
                    split += 1
            out.append((t, xs))
        secs.append((r, out))
    assert set(plan) == names, sorted(set(plan) ^ names)
    if copy:
        os.makedirs(dst, exist_ok=True)
        n = 0
        for a, b in plan.items():
            if not os.path.exists(f'{dst}/{b}'):
                shutil.copyfile(f'{photo}/{a}', f'{dst}/{b}')
                n += 1
        print('скопійовано', n)
    for a, b in plan.items():
        assert os.path.getsize(f'{photo}/{a}') == os.path.getsize(f'{dst}/{b}'), b
    n = check(flat_ids(secs), dst, f'{slug} 2 клас ({PDF_YEAR})')
    L = [head,
         f'// Видання {PDF_YEAR}, посторінково: с. {first}–{last} ({len(pages)} стор. = {n} картинок, розбитих сторінок {split}: N.webp «Nа» + N-2.webp «Nб»).',
         f'// Картинки в {PDF_YEAR}/. Сверено: 0/0/0 vs {n} файлів.',
         '// Згенеровано scripts/gdz/gen_zaika_skvortsova_mat2.py.', '']
    L += meta_ts('meta', meta) + TYPES.split('\n') + sections_ts('sections', secs)
    L += ['export const exercisesCount = countOf(sections);',
          '/** Сторінок підручника (кнопок більше: частину сторінок розбито на «а» і «б»). */',
          f'export const pagesCount = {len(pages)};', '']
    path = f'{REPO}/src/data/{slug}-matematyka-2.ts'
    open(path, 'w', encoding='utf-8').write('\n'.join(L))
    print('wrote', path)


def zaika(copy):
    book('zaika', 'математика 2 клас Заїка', 4, 143, ZAIKA_TITLES, [
        'Повторення вивченого за 1 клас',
        'Властивості додавання і віднімання',
        'Табличне додавання і віднімання в межах 20. Многокутник',
        'Додавання і віднімання з переходом через розряд. Величини',
        'Множення і ділення',
        'Табличне множення і ділення',
        'Тренувальні вправи',
        'Мої математичні успіхи',
        'Довідничок з додаткових тем',
    ], '// Дані книги «Математика, 2 клас» — Антоніна Заїка, Світлана Тарнавська.', {
        'author': 'Антоніна Заїка, Світлана Тарнавська', 'publisher': 'Підручники і посібники', 'city': 'Тернопіль',
        'year': PDF_YEAR, 'program': 'НУШ',
        'grif': 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 07.01.2025 № 22)',
        'updatedAt': UPDATED}, copy)


def skvortsova(copy):
    book('skvortsova', 'математика 2 клас Скворцова', 4, 139, SKV_TITLES, [
        'Розділ 1. Узагальнюємо та впорядковуємо знання і вміння за 1 клас',
        'Розділ 2. Додаємо і віднімаємо числа з переходом через десяток у межах 20',
        'Розділ 3. Розв’язуємо складені задачі',
        'Розділ 4. Додаємо і віднімаємо числа з переходом через розряд у межах 100',
        'Розділ 5. Вивчаємо арифметичні дії множення і ділення. Табличне множення і ділення',
    ], '// Дані книги «Математика, 2 клас» — Світлана Скворцова, Оксана Онопрієнко.', {
        'author': 'Світлана Скворцова, Оксана Онопрієнко', 'publisher': 'Ранок', 'city': 'Київ • Харків',
        'year': PDF_YEAR, 'program': 'НУШ',
        'grif': 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 21.02.2025 № 345)',
        'updatedAt': UPDATED}, copy)


BOOKS = {'zaika': zaika, 'skvortsova': skvortsova}
if __name__ == '__main__':
    args = sys.argv[1:]
    for b in [a for a in args if a != '--copy'] or BOOKS:
        BOOKS[b]('--copy' in args)
