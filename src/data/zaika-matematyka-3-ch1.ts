// Дані книги «Математика, 3 клас, частина 1» — Антоніна Заїка, Світлана Тарнавська, видання 2025.
// Вправи 1..594, розділи й теми — зміст.html (= друкований ЗМІСТ). Без картинок: «Квест-урок» (с. 66–67).
// Картинки в 2025/. Звірено: 0 missing / 0 extra / 0 dup vs 594 файлів.
// Згенеровано scripts/gdz/gen_zaika_skvortsova_mat3.py — руками не правити.

export const meta = {
  author: 'Антоніна Заїка, Світлана Тарнавська',
  publisher: 'Підручники і посібники',
  city: 'Тернопіль',
  year: 2025,
  program: 'НУШ',
  grif: 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 07.01.2025 № 22)',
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
    rozdil: 'Повторення вивченого матеріалу за 2 клас',
    paragraphs: [
    { title: '', topics: [
      { title: 'Нумерація чисел у межах 100', numbers: [...range(1, 13)] },
      { title: 'Порівняння чисел. Назви чисел під час додавання і віднімання', numbers: [...range(14, 25)] },
      { title: 'Додавання чисел', numbers: [...range(26, 39)] },
      { title: 'Віднімання чисел', numbers: [...range(40, 53)] },
      { title: 'Взаємозв’язок додавання і віднімання', numbers: [...range(54, 64)] },
      { title: 'Переставний закон додавання', numbers: [...range(65, 78)] },
      { title: 'Перевірка результатів додавання і віднімання', numbers: [...range(79, 88)] },
      { title: 'Порозрядне додавання і віднімання', numbers: [...range(89, 101)] },
    ] },
    ],
  },
  {
    rozdil: 'Множення і ділення. Табличні випадки множення і ділення',
    paragraphs: [
    { title: '', topics: [
      { title: 'Множення і ділення чисел', numbers: [...range(102, 113)] },
      { title: 'Одиниці маси, місткості (об’єму)', numbers: [...range(114, 124)] },
      { title: 'Переставний закон множення', numbers: [...range(125, 134)] },
      { title: 'Особливі випадки множення і ділення', numbers: [...range(135, 149)] },
      { title: 'Перевірка результатів множення і ділення. Одиниці часу', numbers: [...range(150, 162)] },
      { title: 'Перевір себе', numbers: [...range(163, 172)] },
    ] },
    ],
  },
  {
    rozdil: 'Таблиці множення і ділення',
    paragraphs: [
    { title: '', topics: [
      { title: 'Таблиці множення і ділення з числом 6', numbers: [...range(173, 182)] },
      { title: 'Кути многокутника', numbers: [...range(183, 195)] },
      { title: 'Арифметичні дії з іменованими числами', numbers: [...range(196, 206)] },
      { title: 'Множення і ділення з числом 7', numbers: [...range(207, 219)] },
      { title: 'Визначення температури. Тренувальні вправи', numbers: [...range(220, 229)] },
      { title: 'Множення і ділення з числом 8', numbers: [...range(230, 240)] },
      { title: 'Множення і ділення з числом 9. Вирази зі змінною. Одиниці маси', numbers: [...range(241, 252)] },
      { title: 'Перевір себе', numbers: [...range(253, 267)] },
    ] },
    ],
  },
  {
    rozdil: 'Нумерація чисел у межах 1000',
    paragraphs: [
    { title: '', topics: [
      { title: 'Сотня. Лічба сотнями. Прямокутник', numbers: [...range(268, 280)] },
      { title: 'Додавання і віднімання розрядних чисел. Побудова прямокутника (квадрата)', numbers: [...range(281, 294)] },
      { title: 'Розряд сотень. Утворення трицифрових чисел', numbers: [...range(295, 308)] },
      { title: 'Нумерація чисел', numbers: [...range(309, 319)] },
      { title: 'Читання і запис трицифрових чисел', numbers: [...range(320, 329)] },
      { title: 'Розрядний склад числа', numbers: [...range(330, 340)] },
      { title: 'Нумерація чисел. Одиниці вартості', numbers: [...range(341, 350)] },
      { title: 'Загальна кількість одиниць, десятків і сотень у трицифровому числі', numbers: [...range(351, 361)] },
      { title: 'Порівняння чисел у межах 1000', numbers: [...range(362, 371)] },
      { title: 'Порівняння трицифрових чисел', numbers: [...range(372, 382)] },
      { title: 'Перевір себе', numbers: [...range(383, 394)] },
    ] },
    ],
  },
  {
    rozdil: 'Арифметичні дії з числами в межах 1000 на основі нумерації',
    paragraphs: [
    { title: '', topics: [
      { title: 'Додавання і віднімання числа 1', numbers: [...range(395, 407)] },
      { title: 'Додавання і віднімання на основі складу чисел', numbers: [...range(408, 422)] },
      { title: 'Рівняння. Розв’язок рівняння', numbers: [...range(423, 430)] },
      { title: 'Розв’язування рівнянь', numbers: [...range(431, 440)] },
    ] },
    ],
  },
  {
    rozdil: 'Додавання і віднімання чисел у межах 1000 без переходу через розряди',
    paragraphs: [
    { title: '', topics: [
      { title: 'Сполучний закон додавання', numbers: [...range(441, 451)] },
      { title: 'Додавання чисел виду 540 + 200, 540 + 20, 360 + 40', numbers: [...range(452, 464)] },
      { title: 'Додавання чисел виду 400 + 320, 40 + 320, 40 + 360', numbers: [...range(465, 476)] },
      { title: 'Віднімання чисел виду 830 – 200, 830 – 20', numbers: [...range(477, 485)] },
      { title: 'Додавання чисел виду 520 + 340', numbers: [...range(486, 494)] },
      { title: 'Нерівності зі змінною. Коло', numbers: [...range(495, 505)] },
      { title: 'Віднімання чисел виду 470 – 320. Круг', numbers: [...range(506, 515)] },
      { title: 'Розв’язування нерівностей', numbers: [...range(516, 523)] },
      { title: 'Перевір себе', numbers: [...range(524, 533)] },
    ] },
    ],
  },
  {
    rozdil: 'Усне додавання і віднімання круглих трицифрових чисел з переходом через розряди',
    paragraphs: [
    { title: '', topics: [
      { title: 'Додавання і віднімання чисел виду 90 + 30, 150 – 70. Обернені задачі', numbers: [...range(534, 543)] },
      { title: 'Додавання і віднімання круглих трицифрових чисел', numbers: [...range(544, 553)] },
      { title: 'Формула периметра прямокутника', numbers: [...range(554, 562)] },
      { title: 'Обчислення виразів виду 230 + 70, 230 + 170; 300 – 70, 300 – 170', numbers: [...range(563, 572)] },
      { title: 'Зміна суми від зміни доданка', numbers: [...range(573, 582)] },
      { title: 'Додавання чисел виду 360 + 70, 40 + 270', numbers: [...range(583, 594)] },
    ] },
    ],
  },
];

export const exercisesCount = countOf(sections);
