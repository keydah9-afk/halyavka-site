// Дані книги «Математика, 4 клас, частина 2» — Антоніна Заїка, Світлана Тарнавська. ДВА видання на двох адресах.
// 2026: вправи 1..656 (вправи 622 у підручнику немає) + «Мої математичні успіхи», уроки — зміст.html,
//   розділи — заголовки сторінок PDF. Картинки в 2026/. Сверено: 0/0/0 vs 663 файлів.
// 2021: 648 вправ старої сторінки + 10 «Мої математичні успіхи» (mmu-N), картинки в корені.
//   Сверено: 0/0/0 vs 658 файлів.
// Згенеровано scripts/gdz/gen_skvortsova_zaika_mat4.py.

export const meta = {
  author: 'Антоніна Заїка, Світлана Тарнавська',
  publisher: 'Підручники і посібники',
  city: 'Тернопіль',
  year: 2026,
  program: 'НУШ',
  grif: 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 27.01.2026 № 111)',
  updatedAt: '2026-12-16',
};

export const meta2021 = {
  author: 'Антоніна Заїка, Світлана Тарнавська',
  year: 2021,
  program: 'НУШ',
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
    rozdil: 'Розділ 6. Дії з багатоцифровими числами. Письмове додавання і віднімання',
    paragraphs: [
    { title: '', topics: [
      { title: 'Письмове додавання багатоцифрових чисел', numbers: [...range(1, 12)] },
      { title: 'Письмове віднімання багатоцифрових чисел', numbers: [...range(13, 22)] },
      { title: 'Письмове додавання і віднімання іменованих чисел. Прямокутний паралелепіпед', numbers: [...range(23, 32)] },
      { title: 'Дослідження і розв’язування математичних завдань', numbers: [...range(33, 44)] },
      { title: 'Перевірка результатів додавання і віднімання', numbers: [...range(45, 55)] },
      { title: 'Письмові обчислення. Одиниці часу', numbers: [...range(56, 66)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 7. Письмове множення багатоцифрового числа на одноцифрове',
    paragraphs: [
    { title: '', topics: [
      { title: 'Множення на одноцифрове число', numbers: [...range(67, 76)] },
      { title: 'Обчислення значень виразів на 3–4 дії з дужками і без них', numbers: [...range(77, 86)] },
      { title: 'Обчислення добутків', numbers: [...range(87, 94)] },
      { title: 'Множення чисел виду 56 000 · 4, 5608 · 4. Піраміда', numbers: [...range(95, 106)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 8. Площа',
    paragraphs: [
    { title: '', topics: [
      { title: 'Площа фігури', numbers: [...range(107, 118)] },
      { title: 'Одиниці площі. Квадратний сантиметр', numbers: [...range(119, 130)] },
      { title: 'Площа прямокутника', numbers: [...range(131, 139)] },
      { title: 'Обчислення сторони прямокутника за відомими площею та іншою стороною', numbers: [...range(140, 150)] },
      { title: 'Дослідження одиниць площі', numbers: [...range(151, 160)] },
      { title: 'Одиниці площі. Ар. Гектар', numbers: [...range(161, 171)] },
      { title: 'Дослідження і розв’язування задач на обчислення площі', numbers: [...range(172, 182)] },
      { title: 'Палетка. Вимірювання площі палеткою', numbers: [...range(183, 194)] },
      { title: 'Іменовані числа. Дії з ними', numbers: [...range(195, 202)] },
      { title: 'Письмове множення іменованих чисел на число', numbers: [...range(203, 212)] },
      { title: 'Перевір себе', numbers: [...range(213, 222)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 9. Письмове ділення багатоцифрового числа на одноцифрове',
    paragraphs: [
    { title: '', topics: [
      { title: 'Алгоритм ділення на одноцифрове число', numbers: [...range(223, 232)] },
      { title: 'Письмове ділення іменованих чисел. Циліндр', numbers: [...range(233, 242)] },
      { title: 'Ділення з остачею. Конус', numbers: [...range(243, 252)] },
      { title: 'Ділення у випадку, коли частка містить нулі', numbers: [...range(253, 264)] },
      { title: 'Перевір себе', numbers: [...range(265, 275)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 10. Швидкість тіла в прямолінійному рівномірному русі',
    paragraphs: [
    { title: '', topics: [
      { title: 'Швидкість. Одиниці швидкості', numbers: [...range(276, 284)] },
      { title: 'Формула обчислення швидкості. Куля', numbers: [...range(285, 296)] },
      { title: 'Дослідження і розв’язування задач. Графіки', numbers: [...range(297, 304)] },
      { title: 'Формула обчислення відстані', numbers: [...range(305, 314)] },
      { title: 'Дослідження і розв’язування математичних завдань', numbers: [...range(315, 326)] },
      { title: 'Формула обчислення часу', numbers: [...range(327, 336)] },
      { title: 'Перевір себе', numbers: [...range(337, 346)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 11. Письмове множення на двоцифрове число',
    paragraphs: [
    { title: '', topics: [
      { title: 'Обчислення. Задачі з буквеними даними', numbers: [...range(347, 357)] },
      { title: 'Множення чисел виду 3205 · 20', numbers: [...range(358, 367)] },
      { title: 'Множення чисел виду 463 · 27', numbers: [...range(368, 377)] },
      { title: 'Розв’язування задач, пов’язаних з рухом', numbers: [...range(378, 386)] },
      { title: 'Множення чисел виду 305 · 27', numbers: [...range(387, 396)] },
      { title: 'Множення круглих багатоцифрових чисел', numbers: [...range(397, 405)] },
      { title: 'Обчислення значень виразів', numbers: [...range(406, 415)] },
      { title: 'Перевір себе', numbers: [...range(416, 425)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 12. Письмове ділення багатоцифрового числа на двоцифрове',
    paragraphs: [
    { title: '', topics: [
      { title: 'Ділення чисел виду 24 000 : 800', numbers: [...range(426, 435)] },
      { title: 'Ділення багатоцифрових чисел з остачею', numbers: [...range(436, 442)] },
      { title: 'Алгоритм письмового ділення на двоцифрове число', numbers: [...range(443, 450)] },
      { title: 'Закони і властивості арифметичних дій. Ділення на двоцифрове число', numbers: [...range(451, 459)] },
      { title: 'Ділення чисел виду 304 500 : 75', numbers: [...range(460, 469)] },
      { title: 'Математичні завдання та їх дослідження', numbers: [...range(470, 478)] },
      { title: 'Обчислення значень числових і буквених виразів', numbers: [...range(479, 486)] },
      { title: 'Перевір себе', numbers: [...range(487, 496)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 13. Письмове множення на трицифрове число',
    paragraphs: [
    { title: '', topics: [
      { title: 'Алгоритм множення на трицифрове число', numbers: [...range(497, 506)] },
      { title: 'Множення чисел виду 208 · 135', numbers: [...range(507, 515)] },
      { title: 'Множення чисел виду 483 · 306', numbers: [...range(516, 525)] },
      { title: 'Дослідження і розв’язування задач. Стовпчикові діаграми', numbers: [...range(526, 534)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 14. Письмове ділення на трицифрове число',
    paragraphs: [
    { title: '', topics: [
      { title: 'Ділення чисел виду 47 500 : 500', numbers: [...range(535, 545)] },
      { title: 'Обчислення часток. Кругові діаграми', numbers: [...range(546, 554)] },
      { title: 'Письмове ділення на трицифрове число з одноцифровою часткою', numbers: [...range(555, 565)] },
      { title: 'Алгоритм письмового ділення на трицифрове число', numbers: [...range(566, 574)] },
      { title: 'Обчислення значень виразів', numbers: [...range(575, 586)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 15. Звичайні дроби',
    paragraphs: [
    { title: '', topics: [
      { title: 'Частини. Утворення, порівняння частин', numbers: [...range(587, 598)] },
      { title: 'Звичайний дріб. Чисельник, знаменник дробу', numbers: [...range(599, 607)] },
      { title: 'Порівняння дробів', numbers: [...range(608, 616)] },
      { title: 'Дроби, які дорівнюють одиниці', numbers: [...range(617, 621), ...range(623, 628)] },
      { title: 'Знаходження дробу від числа', numbers: [...range(629, 640)] },
      { title: 'Знаходження числа за значенням його дробу', numbers: [...range(641, 648)] },
      { title: 'Розв’язування задач', numbers: [...range(649, 656)] },
    ] },
    ],
  },
  {
    rozdil: 'Мої математичні успіхи',
    paragraphs: [
    { title: '', topics: [
      { title: 'Мої математичні успіхи', numbers: [{ file: 'uspikhy-1', label: 'У1' }, { file: 'uspikhy-2', label: 'У2' }, { file: 'uspikhy-3', label: 'У3' }, { file: 'uspikhy-4', label: 'У4' }, { file: 'uspikhy-5', label: 'У5' }, { file: 'uspikhy-6', label: 'У6' }, { file: 'uspikhy-7', label: 'У7' }, { file: 'uspikhy-8', label: 'У8' }] },
    ] },
    ],
  },
];

export const sections2021: Section[] = [
  {
    rozdil: 'Математика 4 клас, частина 2 (видання 2021 року)',
    paragraphs: [
    { title: '', topics: [
      { title: 'Вправи 1–100', numbers: [...range(1, 100)] },
      { title: 'Вправи 101–200', numbers: [...range(101, 200)] },
      { title: 'Вправи 201–300', numbers: [...range(201, 300)] },
      { title: 'Вправи 301–400', numbers: [...range(301, 400)] },
      { title: 'Вправи 401–500', numbers: [...range(401, 500)] },
      { title: 'Вправи 501–600', numbers: [...range(501, 600)] },
      { title: 'Вправи 601–648', numbers: [...range(601, 648)] },
    ] },
    ],
  },
  {
    rozdil: 'Мої математичні успіхи',
    paragraphs: [
    { title: '', topics: [
      { title: 'Мої математичні успіхи', numbers: [{ file: 'mmu-1', label: 'У1' }, { file: 'mmu-2', label: 'У2' }, { file: 'mmu-3', label: 'У3' }, { file: 'mmu-4', label: 'У4' }, { file: 'mmu-5', label: 'У5' }, { file: 'mmu-6', label: 'У6' }, { file: 'mmu-7', label: 'У7' }, { file: 'mmu-8', label: 'У8' }, { file: 'mmu-9', label: 'У9' }, { file: 'mmu-10', label: 'У10' }] },
    ] },
    ],
  },
];

export const exercisesCount = countOf(sections);
export const exercisesCount2021 = countOf(sections2021);
