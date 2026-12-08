// Дані книги «Математика, 4 клас, частина 1» — Антоніна Заїка, Світлана Тарнавська. ДВА видання (EditionPicker).
// 2026: вправи 1..717 + «Мої математичні успіхи», уроки — зміст.html, розділи — ЗМІСТ PDF. Картинки в 2026/.
//   Сверено: 0/0/0 vs 731 файлів.
// 2021: 718 вправ старої сторінки, картинки N.webp у корені.
// Згенеровано scripts/gdz/gen_skvortsova_zaika_mat4.py.

export const meta = {
  author: 'Антоніна Заїка, Світлана Тарнавська',
  publisher: 'Підручники і посібники',
  city: 'Тернопіль',
  year: 2026,
  program: 'НУШ',
  grif: 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 27.01.2026 № 111)',
  updatedAt: '2026-12-08',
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
    rozdil: 'Розділ 1. Повторення вивченого матеріалу в 3 класі',
    paragraphs: [
    { title: '', topics: [
      { title: 'Нумерація трицифрових чисел', numbers: [...range(1, 13)] },
      { title: 'Склад чисел з розрядних доданків', numbers: [...range(14, 26)] },
      { title: 'Дослідження трицифрових чисел', numbers: [...range(27, 39)] },
      { title: 'Порівняння трицифрових чисел', numbers: [...range(40, 52)] },
      { title: 'Арифметичні дії з числами', numbers: [...range(53, 65)] },
      { title: 'Додавання і віднімання чисел способом округлення', numbers: [...range(66, 77)] },
      { title: 'Письмове додавання і віднімання чисел', numbers: [...range(78, 91)] },
      { title: 'Обчислення значень виразів зі змінною', numbers: [...range(92, 102)] },
      { title: 'Перевірка результатів додавання і віднімання', numbers: [...range(103, 112)] },
      { title: 'Зміна суми і різниці від зміни їх компонентів', numbers: [...range(113, 123)] },
      { title: 'Способи усного множення', numbers: [...range(124, 135)] },
      { title: 'Зміна добутку від зміни множників. Стовпчикові діаграми', numbers: [...range(136, 147)] },
      { title: 'Обчислення значень виразів. Одиниці маси', numbers: [...range(148, 160)] },
      { title: 'Множення і ділення. Їх взаємозв’язок', numbers: [...range(161, 172)] },
      { title: 'Зміна частки від зміни діленого, дільника', numbers: [...range(173, 183)] },
      { title: 'Письмове додавання і віднімання трицифрових чисел. Лінійні геометричні фігури', numbers: [...range(184, 198)] },
      { title: 'Ділення з остачею. Площинні геометричні фігури', numbers: [...range(199, 211)] },
      { title: 'Перевір себе', numbers: [...range(212, 224)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 2. Письмове множення і ділення на одноцифрове число',
    paragraphs: [
    { title: '', topics: [
      { title: 'Алгоритм письмового множення', numbers: [...range(225, 236)] },
      { title: 'Множення трицифрового числа на одноцифрове', numbers: [...range(237, 249)] },
      { title: 'Письмове множення чисел виду 203 · 4, 170 · 4', numbers: [...range(250, 261)] },
      { title: 'Алгоритм письмового ділення. Розв’язування рівнянь', numbers: [...range(262, 274)] },
      { title: 'Письмове ділення на одноцифрове число', numbers: [...range(275, 286)] },
      { title: 'Визначення кількості цифр частки', numbers: [...range(287, 300)] },
      { title: 'Письмове ділення чисел виду 306 : 3, 508 : 4', numbers: [...range(301, 311)] },
      { title: 'Ділення чисел виду 424 : 4. Розв’язування задач', numbers: [...range(312, 322)] },
      { title: 'Кути. Види кутів', numbers: [...range(323, 332)] },
      { title: 'Перевір себе', numbers: [...range(333, 342)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 3. Письмове множення і ділення на двоцифрове число',
    paragraphs: [
    { title: '', topics: [
      { title: 'Письмове множення на розрядне число. Одиниці довжини', numbers: [...range(343, 354)] },
      { title: 'Письмове ділення на розрядне число', numbers: [...range(355, 366)] },
      { title: 'Дослідження і розв’язування задач різними способами', numbers: [...range(367, 378)] },
      { title: 'Множення і ділення на круглі числа', numbers: [...range(379, 388)] },
      { title: 'Множення двоцифрових чисел', numbers: [...range(389, 400)] },
      { title: 'Обчислення значень виразів. Прямокутник', numbers: [...range(401, 412)] },
      { title: 'Письмове ділення на двоцифрове число з одноцифровою часткою', numbers: [...range(413, 424)] },
      { title: 'Ділення на двоцифрове число способом округлення. Кругові діаграми', numbers: [...range(425, 435)] },
      { title: 'Письмове ділення чисел виду 768 : 24', numbers: [...range(436, 446)] },
      { title: 'Письмове ділення з остачею', numbers: [...range(447, 458)] },
      { title: 'Дослідження і розв’язування рівнянь', numbers: [...range(459, 469)] },
      { title: 'Письмове множення і ділення чисел. Одиниці часу', numbers: [...range(470, 479)] },
      { title: 'Перевір себе', numbers: [...range(480, 489)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 4. Нумерація багатоцифрових чисел',
    paragraphs: [
    { title: '', topics: [
      { title: 'Тисяча. Розрядні числа четвертого розряду', numbers: [...range(490, 502)] },
      { title: 'Розряди. Одиниці тисяч, десятки тисяч', numbers: [...range(503, 516)] },
      { title: 'Розрядні числа п’ятого розряду', numbers: [...range(517, 529)] },
      { title: 'Розрядні числа шостого розряду', numbers: [...range(530, 543)] },
      { title: 'Розряди і класи багатоцифрових чисел', numbers: [...range(544, 552)] },
      { title: 'Утворення багатоцифрових чисел', numbers: [...range(553, 563)] },
      { title: 'Співвідношення між розрядними одиницями. Розрядний склад числа', numbers: [...range(564, 574)] },
      { title: 'Усна і письмова нумерація багатоцифрових чисел', numbers: [...range(575, 589)] },
      { title: 'Перевір себе', numbers: [...range(590, 600)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 5. Використання нумерації для виконання дій. Усні обчислення',
    paragraphs: [
    { title: '', topics: [
      { title: 'Виконання дій на основі нумерації', numbers: [...range(601, 612)] },
      { title: 'Порівняння багатоцифрових чисел', numbers: [...range(613, 623)] },
      { title: 'Визначення в числі загальної кількості одиниць кожного розряду', numbers: [...range(624, 635)] },
      { title: 'Множення багатоцифрових чисел на розрядні одиниці', numbers: [...range(636, 647)] },
      { title: 'Ділення багатоцифрових чисел на розрядні одиниці', numbers: [...range(648, 657)] },
      { title: 'Додавання і віднімання багатоцифрових чисел на основі нумерації', numbers: [...range(658, 669)] },
      { title: 'Додавання і віднімання круглих багатоцифрових чисел. Куб', numbers: [...range(670, 682)] },
      { title: 'Множення і ділення круглих багатоцифрових чисел на одноцифрове число', numbers: [...range(683, 695)] },
      { title: 'Ділення круглих чисел виду 48 000 : 800', numbers: [...range(696, 705)] },
      { title: 'Ділення круглих чисел виду 840 000 : 14', numbers: [...range(706, 717)] },
    ] },
    ],
  },
  {
    rozdil: 'Мої математичні успіхи',
    paragraphs: [
    { title: '', topics: [
      { title: 'Мої математичні успіхи', numbers: [{ file: 'uspikhy-1', label: 'У1' }, { file: 'uspikhy-2', label: 'У2' }, { file: 'uspikhy-3', label: 'У3' }, { file: 'uspikhy-4', label: 'У4' }, { file: 'uspikhy-5', label: 'У5' }, { file: 'uspikhy-6', label: 'У6' }, { file: 'uspikhy-7', label: 'У7' }, { file: 'uspikhy-8', label: 'У8' }, { file: 'uspikhy-9', label: 'У9' }, { file: 'uspikhy-10', label: 'У10' }, { file: 'uspikhy-11', label: 'У11' }, { file: 'uspikhy-12', label: 'У12' }, { file: 'uspikhy-13', label: 'У13' }, { file: 'uspikhy-14', label: 'У14' }] },
    ] },
    ],
  },
];

export const sections2021: Section[] = [
  {
    rozdil: 'Математика 4 клас, частина 1 (видання 2021 року)',
    paragraphs: [
    { title: '', topics: [
      { title: 'Вправи 1–100', numbers: [...range(1, 100)] },
      { title: 'Вправи 101–200', numbers: [...range(101, 200)] },
      { title: 'Вправи 201–300', numbers: [...range(201, 300)] },
      { title: 'Вправи 301–400', numbers: [...range(301, 400)] },
      { title: 'Вправи 401–500', numbers: [...range(401, 500)] },
      { title: 'Вправи 501–600', numbers: [...range(501, 600)] },
      { title: 'Вправи 601–700', numbers: [...range(601, 700)] },
      { title: 'Вправи 701–718', numbers: [...range(701, 718)] },
    ] },
    ],
  },
];

export const exercisesCount = countOf(sections);
export const exercisesCount2021 = countOf(sections2021);
