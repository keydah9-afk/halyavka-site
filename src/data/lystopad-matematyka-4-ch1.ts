// Дані книги «Математика, 4 клас, частина 1» — Наталія Листопад. ДВА видання на одній сторінці (EditionPicker).
// 2026 (НУШ, УОВЦ «Оріон», Київ), 1..725: розділи — зміст.html фінального видання; теми розділів 1 і 3 —
//   з друкованого Змісту, розділ 2 — сотнями. Картинки N.webp у корені папки. Сверено: 0/0/0 vs 725 файлів.
// 2021: 1..726, як на старій сторінці, картинки в підпапці 2021/. Сверено: 0/0/0 vs 726 файлів.
// Згенеровано scripts/gdz/gen_lystopad_mat4.py.

export const meta = {
  author: 'Наталія Листопад',
  publisher: 'УОВЦ «Оріон»',
  city: 'Київ',
  year: 2026,
  program: 'НУШ',
  grif: 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 27.01.2026 № 111)',
  updatedAt: '2026-12-06',
};

export const meta2021 = {
  author: 'Наталія Листопад',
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
    rozdil: 'Розділ 1. Повторення вивченого в 3 класі. Письмове множення і ділення',
    paragraphs: [
    { title: '', topics: [
      { title: 'Повторення: нумерація, додавання і віднімання в межах 1000', numbers: [...range(1, 25)] },
      { title: 'Склад числа. Округлення. Рівняння. Обернені задачі', numbers: [...range(26, 52)] },
      { title: 'Письмове множення на одноцифрове число', numbers: [...range(53, 86)] },
      { title: 'Множення чисел, що закінчуються нулем. Властивості множення', numbers: [...range(87, 121)] },
      { title: 'Письмове ділення на одноцифрове число', numbers: [...range(122, 151)] },
      { title: 'Ділення з нулем у частці. Перевірка ділення', numbers: [...range(152, 185)] },
      { title: 'Блок-схеми та діаграми в задачах', numbers: [...range(186, 203)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 2. Нумерація чисел у межах мільйона. Величини',
    paragraphs: [
    { title: '', topics: [
      { title: 'Вправи 204–303', numbers: [...range(204, 303)] },
      { title: 'Вправи 304–403', numbers: [...range(304, 403)] },
      { title: 'Вправи 404–503', numbers: [...range(404, 503)] },
      { title: 'Вправи 504–533', numbers: [...range(504, 533)] },
    ] },
    ],
  },
  {
    rozdil: 'Розділ 3. Додавання і віднімання багатоцифрових чисел',
    paragraphs: [
    { title: '', topics: [
      { title: 'Закони та властивості додавання', numbers: [...range(534, 553)] },
      { title: 'Віднімання натуральних чисел. Взаємозв’язок дій', numbers: [...range(554, 581)] },
      { title: 'Письмове додавання і віднімання багатоцифрових чисел', numbers: [...range(582, 619)] },
      { title: 'Кути (прямий, гострий, тупий)', numbers: [...range(620, 635)] },
      { title: 'Властивості суми і різниці. Зміна результату дії', numbers: [...range(636, 662)] },
      { title: 'Додавання і віднімання іменованих чисел', numbers: [...range(663, 680)] },
      { title: 'Задачі на знаходження відстані та часу', numbers: [...range(681, 706)] },
      { title: 'Рівняння. Задачі за діаграмами', numbers: [...range(707, 725)] },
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
      { title: 'Вправи 701–726', numbers: [...range(701, 726)] },
    ] },
    ],
  },
];

export const exercisesCount = countOf(sections);
export const exercisesCount2021 = countOf(sections2021);
