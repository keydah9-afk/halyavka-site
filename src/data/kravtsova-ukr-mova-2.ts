// Укр мова 2 клас Кравцова, 2025. Картинки: /images/2-klas/gdz-ukr-mova-kravtsova/2025/. Звірено: 0 missing / 0 extra / 0 dup vs 497 файлів.
// Згенеровано scripts/gdz/gen_2klas_2025.py — руками не правити.

export const meta = {
  author: 'Надія Кравцова, Ольга Придаток',
  publisher: 'Підручники і посібники',
  city: 'Тернопіль',
  year: 2025,
  program: 'НУШ',
  grif: 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 21.02.2025 № 345)',
  updatedAt: '2027-01-01',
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

export const sections: Section[] = [
  {
    rozdil: 'Звуки і букви. Склад. Наголос. Звуко-буквений склад слів',
    paragraphs: [{ title: '', topics: [
      { title: 'Звуки і букви', numbers: [...range(1, 12)] },
      { title: 'Алфавіт. Користування алфавітом у роботі зі словниками', numbers: [...range(13, 30)] },
      { title: 'Голосні та приголосні звуки', numbers: [...range(31, 46)] },
      { title: 'Склад, поділ слів на склади', numbers: [...range(47, 72)] },
      { title: 'Наголос', numbers: [...range(73, 90)] },
      { title: 'Позначення приголосних звуків буквами', numbers: [...range(91, 118)] },
      { title: 'Тверді та м’які приголосні звуки. Позначення м’якості приголосних буквами', numbers: [...range(119, 124)] },
      { title: 'Буквосполучення ьо, йо', numbers: [...range(125, 140)] },
      { title: 'Подовжені м’які приголосні звуки', numbers: [...range(141, 159)] },
      { title: 'Дзвінкі та глухі приголосні звуки', numbers: [...range(160, 173)] },
      { title: 'Апостроф', numbers: [...range(174, 194)] },
    ] }],
  },
  {
    rozdil: 'Слово. Значення слова',
    paragraphs: [{ title: '', topics: [
      { title: 'Спостереження за значенням слова', numbers: [...range(195, 205)] },
      { title: 'Тематичні групи слів', numbers: [...range(206, 216)] },
      { title: 'Слова, близькі за значенням', numbers: [...range(217, 228)] },
      { title: 'Багатозначні слова', numbers: [...range(229, 234)] },
      { title: 'Пряме і переносне значення слова', numbers: [...range(235, 242)] },
    ] }],
  },
  {
    rozdil: 'Частини мови',
    paragraphs: [{ title: '', topics: [
      { title: 'Поняття про частини мови', numbers: [...range(243, 247)] },
      { title: 'Слова, що називають предмети (іменники)', numbers: [...range(248, 270)] },
      { title: 'Велика буква в іменах, по батькові, прізвищах', numbers: [...range(271, 295)] },
      { title: 'Слова, які називають ознаки предметів (прикметники)', numbers: [...range(296, 335)] },
      { title: 'Слова, які називають дії предметів (дієслова)', numbers: [...range(336, 368)] },
      { title: 'Слова, які називають кількість предметів (числівники)', numbers: [...range(369, 383)] },
      { title: 'Слова, які слугують для зв’язку слів у реченні', numbers: [...range(384, 403)] },
    ] }],
  },
  {
    rozdil: 'Речення. Дослідження і конструювання речень',
    paragraphs: [{ title: '', topics: [
      { title: 'Основні ознаки речення', numbers: [...range(404, 420)] },
      { title: 'Розповідні речення', numbers: [...range(421, 428)] },
      { title: 'Питальні речення', numbers: [...range(429, 437)] },
      { title: 'Спонукальні речення', numbers: [...range(438, 452)] },
    ] }],
  },
  {
    rozdil: 'Текст. Дослідження і складання текстів',
    paragraphs: [{ title: '', topics: [
      { title: 'Спостереження за основними ознаками тексту', numbers: [...range(453, 463)] },
      { title: 'Типи текстів', numbers: [...range(464, 476)] },
      { title: 'Будова тексту', numbers: [...range(477, 492)] },
    ] }],
  },
  {
    rozdil: 'Повторення',
    paragraphs: [{ title: '', topics: [
      { title: 'Повторення', numbers: [...range(493, 497)] },
    ] }],
  },
];

export const exercisesCount = 497;
