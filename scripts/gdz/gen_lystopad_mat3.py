# -*- coding: utf-8 -*-
# «Математика, 3 клас» — Наталія Листопад (НУШ, УОВЦ «Оріон»), частини 1 і 2. ДВА видання на двох адресах
# (рішення 16.12.2026, як у 4 класі): основна адреса — видання 2025, `…-chN-2020/` — видання 2020.
#
# 2025 — фото з `файлы/математика 3 клас Листопад частина N/фото/` (зміст.html: розділи h2, у ч.2 ще дві теми h3).
#   Картинки → public/images/3-klas/gdz-matematyka-lystopad-chN/2025/, імена — за схемою старих файлів,
#   щоб `#N` на основній адресі вів на ту саму вправу:
#     vprava-N → N, dodatkove-N → dodatkove-zavdannya-N, horishok-N → zavdannya-z-logichnym-navantazhennyam-N,
#     lohika-N → zzln-N.
#   Довгі розділи без тем нарізаються сотнями (друкований Зміст 2025 тем не має — лише розділи).
# 2020 — те, що стояло на сайті до 16.12.2026: картинки в КОРЕНІ папки (не чіпати — на них deep-link-и),
#   розділи й теми — як були в data-файлі (з навігатора; межі розділів не збігаються з друкованим Змістом 2020,
#   але кнопки збережені як були). Тексти цих картинок — видання 2020 (звірено з PDF 2020 на UNTITLED).
#
# Запуск: python3 scripts/gdz/gen_lystopad_mat3.py [--copy]   (--copy — спершу скопіювати фото 2025 у public)
import sys, os, re, shutil
sys.path.insert(0, os.path.dirname(__file__))
from zmist_lib import SAVE, REPO, parse, check, meta_ts, sections_ts, flat_ids, TYPES

IMG = REPO + "/public/images/3-klas/gdz-matematyka-lystopad-ch"
SRC = SAVE + "/математика 3 клас Листопад частина {}"
UPDATED = '2026-12-17'
META = {
    'author': 'Наталія Листопад',
    'publisher': 'УОВЦ «Оріон»',
    'city': 'Київ',
    'year': 2025,
    'program': 'НУШ',
    'grif': 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 07.01.2025 № 22)',
    'updatedAt': UPDATED,
}
META2020 = {  # титулка й зворот PDF 2020 (UNTITLED/учебники/3/Matematyka-3kl-Lystopad-ch1.pdf, -ch2.pdf)
    'author': 'Наталія Листопад',
    'publisher': 'УОВЦ «Оріон»',
    'city': 'Київ',
    'year': 2020,
    'program': 'НУШ',
    'grif': 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 21.02.2020 № 271)',
    'updatedAt': UPDATED,
}
RENAME = [
    (r'vprava-(\d+)', r'\1'),
    (r'dodatkove-(\d+)', r'dodatkove-zavdannya-\1'),
    (r'horishok-(\d+)', r'zavdannya-z-logichnym-navantazhennyam-\1'),
    (r'lohika-(\d+)', r'zzln-\1'),
]


def new_id(x):
    for a, b in RENAME:
        if re.fullmatch(a, x):
            return re.sub(a, b, x)
    raise SystemExit(f'невідоме ім’я: {x}')


def r(a, b):
    return list(range(a, b + 1))


def hundreds(nums):
    out = []
    for i in range(0, len(nums), 100):
        ch = nums[i:i + 100]
        out.append((f'Вправи {ch[0]}–{ch[-1]}', ch))
    return out


def special(prefix, n):
    return [(f'{prefix}-{i}', str(i)) for i in range(1, n + 1)]


def copy_photos(part):
    src, dst = SRC.format(part) + '/фото', f'{IMG}{part}/2025'
    os.makedirs(dst, exist_ok=True)
    n = 0
    for f in sorted(os.listdir(src)):
        if not f.endswith('.webp') or f.startswith('._'):
            continue
        shutil.copy2(f'{src}/{f}', f'{dst}/{new_id(f[:-5])}.webp')
        n += 1
    print(f'ч.{part}: скопійовано {n} фото → {dst}')


def build2025(part):
    z = parse(SRC.format(part) + '/зміст.html')
    main, spec = [], []
    for rname, ts in z:
        ids = [x for _, xs in ts for x in xs]
        if all(x.startswith('vprava-') for x in ids):
            topics = []
            for t, xs in ts:
                nums = [int(x[7:]) for x in xs]
                topics += [(t, nums)] if t else hundreds(nums)
            main.append((rname, topics))
        else:  # спецблоки — згорнуті, як і в старому виданні
            spec.append((rname, [(new_id(x), x.split('-')[-1]) for x in ids], 'collapsed'))
    nums = [x for _, ts in main for _, xs in ts for x in xs]
    assert nums == r(1, len(nums)), f'ч.{part}: нумерація вправ 2025 з розривами'
    return main + [('Підсумкові матеріали', spec)]


if '--copy' in sys.argv:
    copy_photos(1)
    copy_photos(2)

# ---------- видання 2020: як було на сайті до 16.12.2026 ----------
OLD = {
    1: [
        ('Розділ 1. Повторення вивченого в 2 класі', [
            ('Нумерація, додавання і віднімання в межах 100', r(1, 42)),
            ('Периметр, латинський алфавіт, буквені вирази', r(43, 57)),
            ('Дужки, порядок дій, множення та ділення', r(58, 83)),
        ]),
        ('Розділ 2. Табличне множення і ділення', [
            ('Множення і ділення на 3, 4, 5. Задачі на зведення до одиниці', r(84, 263)),
            ('Рівняння, множення і ділення на 6, 7. Діаграми', r(264, 353)),
            ('Множення і ділення на 8, 9. Коло і круг', r(354, 369)),
            ('Дроби (чисельник і знаменник). Знаходження числа за його частиною', r(370, 476)),
        ]),
        ('Розділ 3. Нумерація трицифрових чисел', [
            ('Утворення трицифрових чисел, розряди (сотні, десятки, одиниці)', r(477, 514)),
            ('Порівняння чисел, розрядні доданки, одиниці довжини і маси (км, г, т)', r(515, 581)),
            ('Дії з круглими числами, час (секунди), округлення', r(582, 674)),
        ]),
        ('Підсумкові матеріали', [
            ('Додаткові завдання', special('dodatkove-zavdannya', 19), 'collapsed'),
            ('Міцні горішки під ялинку (логічні задачі)',
             special('zavdannya-z-logichnym-navantazhennyam', 11), 'collapsed'),
        ]),
    ],
    2: [
        ('Розділ 4. Додавання і віднімання в межах 1000', [
            ('Усне додавання і віднімання (круглі числа, обернені задачі)', r(1, 143)),
            ('Письмове додавання і віднімання (додавання трьох доданків)', r(144, 250)),
        ]),
        ('Розділ 5. Множення і ділення в межах 1000', [
            ('Множення і ділення на 10, 100. Ділення числа на добуток', r(251, 335)),
            ('Прямі та обернені задачі, робота з таблицями цін', r(336, 423)),
            ('Ділення суми на число, робота з календарем', r(424, 441)),
            ('Ділення виду 70 : 2, 96 : 4. Задачі на вартість', r(442, 517)),
            ('Ділення з остачею (перевірка остачі)', r(518, 533)),
        ]),
        ('Розділ 6. Повторення за рік. Письмове множення і ділення', [
            ('Повторення нумерації та дій з числами', r(534, 564)),
            ('Алгоритм письмового множення на одноцифрове число', r(565, 592)),
            ('Нерівності, ділення з остачею (повторення), час', r(593, 618)),
            ('Письмове ділення трицифрового числа на одноцифрове', r(619, 652)),
            ('Підсумкове повторення. Дії з іменованими числами', r(653, 675)),
        ]),
        ('Підсумкові матеріали', [
            ('Завдання з логічним навантаженням', special('zzln', 17), 'collapsed'),
        ]),
    ],
}
OLD_COUNT = {1: 704, 2: 692}
RANGE = {1: '1..674 + 19 додаткових + 11 «Міцних горішків»', 2: '1..675 + 17 завдань з логічним навантаженням'}

for part in (1, 2):
    new = build2025(part)
    n25 = check(flat_ids(new), f'{IMG}{part}/2025', f'Листопад 3 ч.{part} (2025)')
    old = OLD[part]
    n20 = check(flat_ids(old), f'{IMG}{part}', f'Листопад 3 ч.{part} (2020)')
    assert len(flat_ids(old)) == OLD_COUNT[part]
    L = [
        f'// Дані книги «Математика, 3 клас, частина {part}» — Наталія Листопад (НУШ, УОВЦ «Оріон», Київ).',
        '// ДВА видання на двох адресах (з 17.12.2026, плашка EditionSwitch):',
        f'//   2025 — /3-klas/gdz-matematyka-lystopad-ch{part}/: розділи — зміст.html (тем у друкованому Змісті немає,',
        f'//   довгі розділи — сотнями), картинки в підпапці 2025/. Сверено: 0 missing / 0 extra / 0 dup vs {n25} файлів.',
        f'//   2020 — /3-klas/gdz-matematyka-lystopad-ch{part}-2020/: {RANGE[part]}, розділи й теми як на сайті',
        f'//   до 17.12.2026, картинки в корені папки. Сверено: 0/0/0 vs {n20} файлів.',
        '// Згенеровано scripts/gdz/gen_lystopad_mat3.py — руками не правити.',
        '',
    ]
    L += meta_ts('meta', META) + meta_ts('meta2020', META2020)
    L += TYPES.split('\n') + sections_ts('sections', new) + sections_ts('sections2020', old)
    L += ['export const exercisesCount = countOf(sections);', 'export const exercisesCount2020 = countOf(sections2020);', '']
    open(f'{REPO}/src/data/lystopad-matematyka-3-ch{part}.ts', 'w', encoding='utf-8').write('\n'.join(L))
print('ok')
