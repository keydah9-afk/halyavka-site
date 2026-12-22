// Дані книги «Математика, 2 клас» — Наталія Листопад (НУШ, УОВЦ «Оріон», Київ).
// ДВА видання на двох адресах (з 22.12.2026, плашка EditionSwitch):
//   2025 — /2-klas/gdz-matematyka-lystopad/: розділи — зміст.html (тем у підручнику немає, довгі розділи — сотнями),
//   картинки в підпапці 2025/. Звірено: 0 missing / 0 extra / 0 dup vs 1003 файлів.
//   2019 — /2-klas/gdz-matematyka-lystopad-2019/: розділи й теми як на сайті до 22.12.2026, картинки в корені папки.
//   Звірено: 0/0/0 vs 1003 файлів.
// Згенеровано scripts/gdz/gen_lystopad_mat2.py — руками не правити.

export const meta = {
  author: 'Наталія Листопад',
  publisher: 'УОВЦ «Оріон»',
  city: 'Київ',
  year: 2025,
  program: 'НУШ',
  grif: 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 21.02.2025 № 345)',
  updatedAt: '2026-12-22',
};

export const meta2019 = {
  author: 'Наталія Листопад',
  publisher: 'УОВЦ «Оріон»',
  city: 'Київ',
  year: 2019,
  program: 'НУШ',
  grif: 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 28.03.2019 № 407)',
  updatedAt: '2026-12-22',
};

export type ExItem = number | string | { file: string; label: string };
export interface Topic {
  title: string;
  numbers: ExItem[];
  collapsed?: boolean;
}
export interface Paragraph {
  title: string;
  topics: Topic[];
}
export interface Section {
  rozdil: string;
  paragraphs: Paragraph[];
}

const range = (from: number, to: number): number[] =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

const countOf = (s: Section[]) =>
  s.flatMap((x) => x.paragraphs.flatMap((p) => p.topics.flatMap((t) => t.numbers))).length;

export const sections: Section[] = [
  {
    rozdil: 'Розділ 1. Повторення вивченого в 1 класі',
    paragraphs: [
    { title: '', topics: [
      { title: 'Вправи 1–70', numbers: [...range(1, 70)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 2. Додавання і віднімання одноцифрових чисел',
    paragraphs: [
    { title: '', topics: [
      { title: 'Вправи 71–170', numbers: [...range(71, 170)] },
      { title: 'Вправи 171–239', numbers: [...range(171, 239)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 3. Додавання і віднімання двоцифрових чисел',
    paragraphs: [
    { title: '', topics: [
      { title: 'Вправи 240–339', numbers: [...range(240, 339)] },
      { title: 'Вправи 340–439', numbers: [...range(340, 439)] },
      { title: 'Вправи 440–507', numbers: [...range(440, 507)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 4. Множення і ділення',
    paragraphs: [
    { title: '', topics: [
      { title: 'Вправи 508–607', numbers: [...range(508, 607)] },
      { title: 'Вправи 608–707', numbers: [...range(608, 707)] },
      { title: 'Вправи 708–807', numbers: [...range(708, 807)] },
      { title: 'Вправи 808–907', numbers: [...range(808, 907)] },
      { title: 'Вправи 908–980', numbers: [...range(908, 980)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 5. Повторення за рік',
    paragraphs: [
    { title: '', topics: [
      { title: 'Вправи 981–1003', numbers: [...range(981, 1003)] },
    ] },
    ],
  },
];

export const sections2019: Section[] = [
  {
    rozdil: 'Розділ 1. Повторення вивченого в 1 класі',
    paragraphs: [
    { title: '', topics: [
      { title: 'Нумерація чисел у межах 100', numbers: [...range(1, 9)] },
      { title: 'Додавання і віднімання в межах 10. Задачі', numbers: [...range(10, 46)] },
      { title: 'Склад числа. Схеми до задач', numbers: [...range(47, 51)] },
      { title: 'Розрядні доданки. Одиниці довжини (дм, см, м)', numbers: [...range(52, 60)] },
      { title: 'Порівняння чисел та виразів', numbers: [...range(61, 65)] },
      { title: 'Довжина ламаної. Задачі на суму та різницю', numbers: [...range(66, 95)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 2. Таблиці додавання й віднімання чисел з переходом через десяток',
    paragraphs: [
    { title: '', topics: [
      { title: 'Додавання чисел 7, 8, 9 з переходом через десяток', numbers: [...range(96, 103)] },
      { title: 'Знаходження невідомого від’ємника. Логічні задачі', numbers: [...range(104, 110)] },
      { title: 'Додавання чисел 6 і 5 з переходом через десяток', numbers: [...range(111, 124)] },
      { title: 'Таблиця додавання чисел 2–9', numbers: [...range(125, 142)] },
      { title: 'Віднімання чисел з переходом через десяток (11 − a)', numbers: [...range(143, 152)] },
      { title: 'Обчислення ланцюжком. Доповнення умов задач', numbers: [...range(153, 159)] },
      { title: 'Віднімання чисел 12 − a. Порівняння величин', numbers: [...range(160, 179)] },
      { title: 'Віднімання чисел 13 − a. Складання плану розв’язування', numbers: [...range(180, 183)] },
      { title: 'Послідовність подій. Задачі на дві дії', numbers: [...range(184, 186)] },
      { title: 'Віднімання чисел 14 − a. Сума розрядних доданків', numbers: [...range(187, 196)] },
      { title: 'Віднімання чисел 15 − a', numbers: [...range(197, 206)] },
      { title: 'Зручні способи обчислення (16 − a)', numbers: [...range(207, 213)] },
      { title: 'Віднімання чисел 17 − a та 18 − a різними способами', numbers: [...range(214, 220)] },
      { title: 'Знаходження невідомого доданка', numbers: [...range(221, 237)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 3. Усне додавання й віднімання чисел у межах 100',
    paragraphs: [
    { title: '', topics: [
      { title: 'Додавання та віднімання круглих чисел', numbers: [...range(238, 255)] },
      { title: 'Багатокутники: вершини, сторони, кути', numbers: [...range(256, 262)] },
      { title: 'Складання виразів до задач', numbers: [...range(263, 265)] },
      { title: 'Периметр багатокутника', numbers: [...range(266, 270)] },
      { title: 'Порядок дій у виразах із дужками', numbers: [...range(271, 314)] },
      { title: 'Додавання виду 45 + 11. Місткість посуду', numbers: [...range(315, 321)] },
      { title: 'Календар. Осінні місяці', numbers: [...range(322, 332)] },
      { title: 'Віднімання виду 59 − 48. Вартість букета', numbers: [...range(333, 340)] },
      { title: 'Додавання виду 26 + 4. Ціна зошитів', numbers: [...range(341, 353)] },
      { title: 'Віднімання виду 40 − 3. Покупка яєць', numbers: [...range(354, 373)] },
      { title: 'Зміна кількості вагонів та аркушів', numbers: [...range(374, 384)] },
      { title: 'Одиниця довжини міліметр (мм)', numbers: [...range(385, 397)] },
      { title: 'Віднімання виду 34 − 6. Кролик-акробат', numbers: [...range(398, 404)] },
      { title: 'Вимірювання довжини ручки та маркера', numbers: [...range(405, 413)] },
      { title: 'Складання виразів до задач на полив', numbers: [...range(414, 427)] },
      { title: 'Додавання виду 38 + 25. Дитячий садок', numbers: [...range(428, 435)] },
      { title: 'Покупка солодощів. Шлях мурашки', numbers: [...range(436, 441)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 4. Геометричні фігури та величини',
    paragraphs: [
    { title: '', topics: [
      { title: 'Прямий кут. Побудова за допомогою косинця', numbers: [...range(442, 446)] },
      { title: 'Доба. Визначення часу за годинником', numbers: [...range(447, 465)] },
      { title: 'Знаходження невідомого доданка в таблицях', numbers: [...range(466, 468)] },
      { title: 'Знаходження третього доданка за сумою', numbers: [...range(469, 473)] },
      { title: 'Розв’язування задач за фіскальним чеком', numbers: [...range(474, 486)] },
      { title: 'Одиниця маси центнер (ц)', numbers: [...range(487, 496)] },
      { title: 'Квадрат', numbers: [...range(497, 506)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 5. Множення та ділення',
    paragraphs: [
    { title: '', topics: [
      { title: 'Поняття множення. Діаграми', numbers: [...range(507, 542)] },
      { title: 'Таблиця множення числа 2. Вартість монет', numbers: [...range(543, 582)] },
      { title: 'Таблиця множення числа 3. Борошно', numbers: [...range(583, 596)] },
      { title: 'Збільшення числа у кілька разів', numbers: [...range(597, 600)] },
      { title: 'Ділення. Зв’язок множення і ділення', numbers: [...range(601, 633)] },
      { title: 'Таблиця ділення на 2. Частка чисел', numbers: [...range(634, 654)] },
      { title: 'Таблиця ділення на 3. Роботи в депо', numbers: [...range(655, 663)] },
      { title: 'Вирази з дужками на множення та ділення', numbers: [...range(664, 666)] },
      { title: 'Множення і ділення чисел 2–4. Закріплення', numbers: [...range(667, 740)] },
      { title: 'Кратне порівняння чисел', numbers: [...range(741, 757)] },
      { title: 'Години і хвилини. Визначення часу', numbers: [...range(758, 763)] },
      { title: 'Дослідження тривалості лічби', numbers: [...range(764, 767)] },
      { title: 'Множення і ділення чисел 5 і 6', numbers: [...range(768, 831)] },
      { title: 'Таблиця Піфагора. Периметр прямокутника', numbers: [...range(832, 840)] },
      { title: 'Таблиця множення та ділення на 7', numbers: [...range(841, 849)] },
      { title: 'Периметр квадрата (сторона · 4)', numbers: [...range(850, 865)] },
      { title: 'Побудова прямокутника на папері в клітинку', numbers: [...range(866, 870)] },
      { title: 'Множення і ділення чисел 8 і 9', numbers: [...range(871, 936)] },
      { title: 'Множення на 1 та на 0', numbers: [...range(937, 948)] },
      { title: 'Ділення на 1 та ділення рівних чисел', numbers: [...range(949, 952)] },
      { title: 'Ділення нуля на число', numbers: [...range(953, 979)] },
      { title: 'Задачі за таблицями товарів', numbers: [...range(980, 984)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 6. Повторення за рік',
    paragraphs: [
    { title: '', topics: [
      { title: 'Дії з числами та виразами', numbers: [...range(985, 987)] },
      { title: 'Відновлення рівностей (множники, добутки)', numbers: [988, 989] },
      { title: 'Ділення та складні вирази', numbers: [...range(990, 996)] },
      { title: 'Одиниці часу (тиждень, доба, година)', numbers: [997, 998] },
      { title: 'Весняний календар. Підсумкові завдання', numbers: [...range(999, 1003)] },
    ] },
    ],
  },
];

export const exercisesCount = countOf(sections);
export const exercisesCount2019 = countOf(sections2019);
