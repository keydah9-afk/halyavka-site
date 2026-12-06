// Дані книги «Математика, 4 клас, частина 2» — Наталія Листопад. ДВА видання на одній сторінці
// (вибір видання — EditionPicker): 2026 (НУШ, УОВЦ «Оріон», фінальний PDF) і 2021 (стара сторінка).
// 2026: розділи — зміст.html, вправи сотнями + «Дізнайся більше» (dizn-N) і логіка (logika-N),
//   картинки в підпапці 2026/. Сверено: 0 missing / 0 extra / 0 dup vs 709 файлів.
// 2021: кнопки 1..528 як на старій сторінці, картинки N.webp у корені папки (адреси не змінились).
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
    rozdil: 'Множення і ділення багатоцифрових чисел',
    paragraphs: [
    { title: '', topics: [
      { title: 'Вправи 1–100', numbers: [...range(1, 100)] },
      { title: 'Вправи 101–200', numbers: [...range(101, 200)] },
      { title: 'Вправи 201–300', numbers: [...range(201, 300)] },
      { title: 'Вправи 301–400', numbers: [...range(301, 400)] },
      { title: 'Вправи 401–500', numbers: [...range(401, 500)] },
      { title: 'Вправи 501–554', numbers: [...range(501, 554)] },
    ] },
    ],
  },
  {
    rozdil: 'Повторення за рік',
    paragraphs: [
    { title: '', topics: [
      { title: 'Вправи 555–654', numbers: [...range(555, 654)] },
      { title: 'Вправи 655–672', numbers: [...range(655, 672)] },
    ] },
    ],
  },
  {
    rozdil: 'Дізнайся більше',
    paragraphs: [
    { title: '', topics: [
      { title: 'Завдання', numbers: [{ file: 'dizn-1', label: 'Д1' }, { file: 'dizn-2', label: 'Д2' }, { file: 'dizn-3', label: 'Д3' }, { file: 'dizn-4', label: 'Д4' }, { file: 'dizn-5', label: 'Д5' }, { file: 'dizn-6', label: 'Д6' }, { file: 'dizn-7', label: 'Д7' }, { file: 'dizn-8', label: 'Д8' }, { file: 'dizn-9', label: 'Д9' }, { file: 'dizn-10', label: 'Д10' }, { file: 'dizn-11', label: 'Д11' }, { file: 'dizn-12', label: 'Д12' }, { file: 'dizn-13', label: 'Д13' }, { file: 'dizn-14', label: 'Д14' }, { file: 'dizn-15', label: 'Д15' }, { file: 'dizn-16', label: 'Д16' }, { file: 'dizn-17', label: 'Д17' }, { file: 'dizn-18', label: 'Д18' }, { file: 'dizn-19', label: 'Д19' }, { file: 'dizn-20', label: 'Д20' }, { file: 'dizn-21', label: 'Д21' }, { file: 'dizn-22', label: 'Д22' }, { file: 'dizn-23', label: 'Д23' }, { file: 'dizn-24', label: 'Д24' }, { file: 'dizn-25', label: 'Д25' }, { file: 'dizn-26', label: 'Д26' }, { file: 'dizn-27', label: 'Д27' }, { file: 'dizn-28', label: 'Д28' }, { file: 'dizn-29', label: 'Д29' }] },
    ] },
    ],
  },
  {
    rozdil: 'Завдання з логічним навантаженням',
    paragraphs: [
    { title: '', topics: [
      { title: 'Завдання', numbers: [{ file: 'logika-1', label: 'Л1' }, { file: 'logika-2', label: 'Л2' }, { file: 'logika-3', label: 'Л3' }, { file: 'logika-4', label: 'Л4' }, { file: 'logika-5', label: 'Л5' }, { file: 'logika-6', label: 'Л6' }, { file: 'logika-7', label: 'Л7' }, { file: 'logika-8', label: 'Л8' }] },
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
      { title: 'Вправи 501–528', numbers: [...range(501, 528)] },
    ] },
    ],
  },
];

export const exercisesCount = countOf(sections);
export const exercisesCount2021 = countOf(sections2021);
