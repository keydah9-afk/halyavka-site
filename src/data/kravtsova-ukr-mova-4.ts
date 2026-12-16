// Дані книги «Українська мова, 4 клас» — Надія Кравцова, Алла Савчук. ДВА видання на двох адресах.
// Нове видання (титулка — 2025, наказ № 1164): 431 вправ 1–432 (354 у підручнику немає), розділи й теми — зміст.html.
//   Картинки в 2026/. Сверено: 0/0/0.
// 2021 («Українська мова та читання, частина 1»): 358 вправ = кнопки старої сторінки (ImageGallery, коміт cae43d6).
//   Картинки N.webp у корені папки (обрізок 299000000000000000000.webp без кнопки — сміття). Сверено: 0/0/0.
// Згенеровано scripts/gdz/gen_kravtsova_ukr4.py.

export const meta = {
  author: 'Надія Кравцова, Алла Савчук',
  publisher: 'Підручники і посібники',
  city: 'Тернопіль',
  year: 2025,
  program: 'НУШ',
  grif: 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 20.08.2025 № 1164)',
  updatedAt: '2026-12-16',
};

export const meta2021 = {
  author: 'Надія Кравцова, Ольга Придаток, Валентина Романова',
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
    rozdil: 'Звуки і букви. Склад. Наголос. Звуко-буквений склад слів',
    paragraphs: [
    { title: '', topics: [
      { title: 'Правильне наголошування слів', numbers: [...range(1, 5)] },
      { title: 'Правильна вимова та написання слів із дзвінкими приголосними в кінці слова і складу перед глухими', numbers: [...range(6, 16)] },
      { title: 'Подовжені м’які приголосні звуки', numbers: [...range(17, 21)] },
      { title: 'Розташування слів за алфавітом', numbers: [...range(22, 27)] },
    ] },
    ],
  },
  {
    rozdil: 'Значення слова',
    paragraphs: [
    { title: '', topics: [
      { title: 'Однозначні та багатозначні слова', numbers: [...range(28, 33)] },
      { title: 'Пряме та переносне значення слів', numbers: [...range(34, 38)] },
      { title: 'Сталі вислови — фразеологізми', numbers: [...range(39, 44)] },
      { title: 'Синоніми та антоніми', numbers: [...range(45, 51)] },
      { title: 'Походження слів', numbers: [...range(52, 57)] },
      { title: 'Нові та застарілі слова', numbers: [...range(58, 67)] },
    ] },
    ],
  },
  {
    rozdil: 'Будова слова',
    paragraphs: [
    { title: '', topics: [
      { title: 'Будова слова', numbers: [...range(68, 73)] },
      { title: 'Правильна вимова та написання ненаголошених голосних [е], [и] в корені слова', numbers: [...range(74, 78)] },
      { title: 'Правильне написання префікса та прийменника', numbers: [...range(79, 84)] },
      { title: 'Правопис апострофа після префікса перед коренем', numbers: [...range(85, 90)] },
      { title: 'Правопис префіксів пре-, при-', numbers: [...range(91, 96)] },
      { title: 'Роль суфікса', numbers: [...range(97, 101)] },
      { title: 'Узагальнення знань про будову слова', numbers: [...range(102, 104)] },
    ] },
    ],
  },
  {
    rozdil: 'Частини мови. Іменник',
    paragraphs: [
    { title: '', topics: [
      { title: 'Частини мови. Іменник', numbers: [...range(105, 109)] },
      { title: 'Конкретні та абстрактні іменники', numbers: [...range(110, 115)] },
      { title: 'Визначення роду та числа іменників', numbers: [...range(116, 122)] },
      { title: 'Відмінки іменників', numbers: [...range(123, 128)] },
      { title: 'Змінювання іменників за числами і відмінками', numbers: [...range(129, 133)] },
      { title: 'Початкова форма іменників', numbers: [...range(134, 139)] },
      { title: 'Визначення відмінка іменника в реченні', numbers: [...range(140, 144)] },
      { title: 'Розрізнення називного та знахідного відмінків', numbers: [...range(145, 149)] },
      { title: 'Розрізнення давального і місцевого відмінків', numbers: [...range(150, 153)] },
      { title: 'Чергування [г], [к], [х] із [з′], [ц′], [с′]', numbers: [...range(154, 158)] },
      { title: 'Чергування [і] з [о], [е]', numbers: [...range(159, 163)] },
      { title: 'Закінчення іменників в орудному відмінку однини. Жіночий рід', numbers: [...range(164, 168)] },
      { title: 'Закінчення іменників в орудному відмінку однини. Чоловічий рід', numbers: [...range(169, 173)] },
      { title: 'Закінчення іменників чоловічого роду з основою на -р', numbers: [...range(174, 178)] },
      { title: 'Змінювання іменників у місцевому відмінку множини', numbers: [...range(179, 183)] },
      { title: 'Узагальнення знань про іменник', numbers: [...range(184, 188)] },
    ] },
    ],
  },
  {
    rozdil: 'Прикметник',
    paragraphs: [
    { title: '', topics: [
      { title: 'Прикметник', numbers: [...range(189, 193)] },
      { title: 'Змінювання прикметників за родами та числами', numbers: [...range(194, 198)] },
      { title: 'Відмінювання прикметників в однині', numbers: [...range(199, 204)] },
      { title: 'Відмінювання прикметників з основою на м’який приголосний', numbers: [...range(205, 209)] },
      { title: 'Зв’язок прикметника з іменником', numbers: [...range(210, 214)] },
      { title: 'Ступені порівняння прикметників', numbers: [...range(215, 220)] },
      { title: 'Прикметники на -ський, -цький, -зький', numbers: [...range(221, 226)] },
      { title: 'Відмінювання прикметників у множині', numbers: [...range(227, 231)] },
      { title: 'Прикметники-синоніми та прикметники-антоніми', numbers: [...range(232, 236)] },
      { title: 'Відмінювання прикметників у множині', numbers: [...range(237, 241)] },
      { title: 'Узагальнення знань про прикметник', numbers: [...range(242, 245)] },
    ] },
    ],
  },
  {
    rozdil: 'Числівник',
    paragraphs: [
    { title: '', topics: [
      { title: 'Числівник', numbers: [...range(246, 249)] },
      { title: 'Кількісні числівники', numbers: [...range(250, 254)] },
      { title: 'Вимова і правопис числівників', numbers: [...range(255, 259)] },
      { title: 'Числівники на позначення часу', numbers: [...range(260, 265)] },
    ] },
    ],
  },
  {
    rozdil: 'Займенник',
    paragraphs: [
    { title: '', topics: [
      { title: 'Займенник', numbers: [...range(266, 271)] },
      { title: 'Особи займенників', numbers: [...range(272, 277)] },
      { title: 'Відмінювання особових займенників в однині', numbers: [...range(278, 283)] },
      { title: 'Відмінювання особових займенників у множині', numbers: [...range(284, 289)] },
      { title: 'Правопис займенників із прийменниками', numbers: [...range(290, 294)] },
    ] },
    ],
  },
  {
    rozdil: 'Дієслово',
    paragraphs: [
    { title: '', topics: [
      { title: 'Дієслово', numbers: [...range(295, 301)] },
      { title: 'Неозначена форма дієслова', numbers: [...range(302, 307)] },
      { title: 'Змінювання дієслів за числами', numbers: [...range(308, 312)] },
      { title: 'Змінювання дієслів за часами', numbers: [...range(313, 319)] },
      { title: 'Змінювання дієслів у теперішньому часі', numbers: [...range(320, 325)] },
      { title: 'Змінювання дієслів у майбутньому часі', numbers: [...range(326, 331)] },
      { title: 'Змінювання дієслів у минулому часі', numbers: [...range(332, 336)] },
      { title: 'Вимова та правопис дієслів на -ся, -сь', numbers: [...range(337, 342)] },
      { title: 'Узагальнення знань про дієслово', numbers: [...range(343, 346)] },
    ] },
    ],
  },
  {
    rozdil: 'Прислівник',
    paragraphs: [
    { title: '', topics: [
      { title: 'Прислівник', numbers: [...range(347, 353)] },
      { title: 'Прислівники-синоніми й антоніми', numbers: [...range(355, 359)] },
      { title: 'Правопис прислівників', numbers: [...range(360, 365)] },
      { title: 'Узагальнення знань про прислівник', numbers: [...range(366, 372)] },
    ] },
    ],
  },
  {
    rozdil: 'Речення',
    paragraphs: [
    { title: '', topics: [
      { title: 'Види речень за метою висловлювання та інтонацією', numbers: [...range(373, 377)] },
      { title: 'Головні та другорядні члени речення', numbers: [...range(378, 382)] },
      { title: 'Зв’язок між словами в реченні', numbers: [...range(383, 388)] },
      { title: 'Однорідні члени речення', numbers: [...range(389, 394)] },
      { title: 'Коми при однорідних членах речення', numbers: [...range(395, 399)] },
      { title: 'Узагальнення з теми «Речення»', numbers: [...range(400, 403)] },
    ] },
    ],
  },
  {
    rozdil: 'Текст',
    paragraphs: [
    { title: '', topics: [
      { title: 'Ознаки й будова тексту', numbers: [...range(404, 408)] },
      { title: 'Тема, головна думка і план тексту', numbers: [...range(409, 412)] },
      { title: 'Типи текстів', numbers: [...range(413, 417)] },
      { title: 'Текст-міркування', numbers: [...range(418, 421)] },
      { title: 'Художній і науково-популярний стилі', numbers: [...range(422, 425)] },
    ] },
    ],
  },
  {
    rozdil: 'Повторення',
    paragraphs: [
    { title: '', topics: [
      { title: 'Повторення', numbers: [...range(426, 432)] },
    ] },
    ],
  },
];

export const sections2021: Section[] = [
  {
    rozdil: 'Українська мова та читання 4 клас, частина 1 (видання 2021 року)',
    paragraphs: [
    { title: '', topics: [
      { title: 'Вправи 1–63', numbers: [...range(1, 5), ...range(7, 50), ...range(53, 63)] },
      { title: 'Вправи 64–131', numbers: [...range(64, 66), 68, 69, ...range(71, 96), ...range(98, 111), 113, 115, 116, ...range(120, 131)] },
      { title: 'Вправи 132–193', numbers: [...range(132, 157), ...range(159, 177), ...range(179, 193)] },
      { title: 'Вправи 194–256', numbers: [...range(194, 226), ...range(228, 240), ...range(242, 246), ...range(248, 256)] },
      { title: 'Вправи 257–324', numbers: [257, 258, ...range(260, 263), 265, ...range(267, 274), ...range(276, 290), ...range(293, 295), ...range(298, 324)] },
      { title: 'Вправи 325–385', numbers: [...range(325, 334), ...range(336, 346), ...range(348, 369), ...range(371, 385)] },
    ] },
    ],
  },
];

export const exercisesCount = countOf(sections);
export const exercisesCount2021 = countOf(sections2021);
