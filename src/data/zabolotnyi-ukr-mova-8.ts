// Дані книги «Українська мова, 8 клас» — Олександр Заболотний, Віктор Заболотний (НУШ, Генеза, Київ, 2025).
// Наскрізні вправи 1..583 (без дір) + 21 рубрика; розділи й § — зміст.html, межі § звірено з PDF.
// Картинки в 2025/ (22.12.2026). Довгі розв’язки розбиті: N = «Nа», N-2 = «Nб»… — старі #N відкривають ту саму вправу.
// Попередні картинки цього ж видання лежать у корені папки, сторінка їх більше не показує.
// Згенеровано scripts/gdz/gen_zab8.py. Сверено: 0 missing / 0 extra / 0 dup vs 689 файлів.

export const meta = {
  author: 'Олександр Заболотний, Віктор Заболотний',
  publisher: 'Генеза',
  city: 'Київ',
  year: 2025,
  program: 'НУШ',
  grif: 'Рекомендовано Міністерством освіти і науки України',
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


export const sections: Section[] = [
  {
    rozdil: 'Вступ',
    paragraphs: [
    { title: '', topics: [
      { title: 'Мова як засіб пізнання, впливу та головна ознака національної ідентичності', numbers: [...range(1, 6)] },
    ] },
    ],
  },
  {
    rozdil: 'Повторення та узагальнення вивченого',
    paragraphs: [
    { title: '', topics: [
      { title: '§ 1. Самостійні частини мови', numbers: [...range(7, 9), { file: '10', label: '10а' }, { file: '10-2', label: '10б' }, ...range(11, 17)] },
      { title: '§ 2. Дієслово та його форми', numbers: [...range(18, 20), { file: '21', label: '21а' }, { file: '21-2', label: '21б' }, ...range(22, 26)] },
      { title: '§ 3. Розряди прислівників за значенням', numbers: [...range(27, 36)] },
      { title: '§ 4. Правопис прислівників', numbers: [...range(37, 46)] },
      { title: '§ 5. Службові частини мови', numbers: [...range(47, 55)] },
      { title: '§ 6. Правопис службових частин мови', numbers: [...range(56, 64), { file: '65', label: '65а' }, { file: '65-2', label: '65б' }] },
      { title: '§ 7. Граматичні помилки', numbers: [...range(66, 73), { file: '74', label: '74а' }, { file: '74-2', label: '74б' }, ...range(75, 95), { file: '96', label: '96а' }, { file: '96-2', label: '96б' }, { file: '96-3', label: '96в' }] },
    ] },
    ],
  },
  {
    rozdil: 'Синтаксис. Пунктуація',
    paragraphs: [
    { title: 'Словосполучення і речення', topics: [
      { title: '§ 8. Словосполучення', numbers: [...range(97, 106), { file: '107', label: '107а' }, { file: '107-2', label: '107б' }] },
      { title: '§ 9. Граматична помилка в словосполученні', numbers: [...range(108, 115)] },
      { title: '§ 10. Речення', numbers: [...range(116, 125)] },
      { title: '§ 11. Підмет', numbers: [...range(126, 133)] },
      { title: '§ 12. Присудок. Простий і складений дієслівний присудок', numbers: [...range(134, 139), { file: '140', label: '140а' }, { file: '140-2', label: '140б' }, ...range(141, 143)] },
      { title: '§ 13. Складений іменний присудок', numbers: [...range(144, 149), { file: '150', label: '150а' }, { file: '150-2', label: '150б' }, ...range(151, 153)] },
      { title: '§ 14. Узгодження головних членів речення', numbers: [...range(154, 160)] },
      { title: '§ 15. Тире між підметом і присудком', numbers: [...range(161, 168)] },
      { title: '§ 16. Узагальнення вивченого з теми «Словосполучення і речення»', numbers: [{ file: '169', label: '169а' }, { file: '169-2', label: '169б' }, ...range(170, 172), { file: '173', label: '173а' }, { file: '173-2', label: '173б' }] },
    ] },
    { title: 'Другорядні члени речення', topics: [
      { title: '§ 17. Означення', numbers: [...range(174, 187)] },
      { title: '§ 18. Прикладка як різновид означення', numbers: [...range(188, 197)] },
      { title: '§ 19. Написання прикладок', numbers: [...range(198, 205), { file: '206', label: '206а' }, { file: '206-2', label: '206б' }] },
      { title: '§ 20. Додаток', numbers: [...range(207, 211), { file: '212', label: '212а' }, { file: '212-2', label: '212б' }, 213, 214] },
      { title: '§ 21. Обставина', numbers: [...range(215, 230)] },
      { title: '§ 22. Порівняльний зворот', numbers: [...range(231, 241)] },
      { title: '§ 23. Порядок слів у реченні. Логічний наголос', numbers: [...range(242, 249)] },
      { title: '§ 24. Узагальнення вивченого з теми «Другорядні члени речення»', numbers: [{ file: '250', label: '250а' }, { file: '250-2', label: '250б' }, ...range(251, 254), { file: '255', label: '255а' }, { file: '255-2', label: '255б' }, { file: '256', label: '256а' }, { file: '256-2', label: '256б' }, { file: '257', label: '257а' }, { file: '257-2', label: '257б' }] },
    ] },
    { title: 'Односкладне речення. Повне і неповне речення', topics: [
      { title: '§ 25. Односкладні речення', numbers: [...range(258, 265)] },
      { title: '§ 26. Означено-особові та неозначено-особові речення', numbers: [...range(266, 282)] },
      { title: '§ 27. Узагальнено-особові речення', numbers: [...range(283, 291)] },
      { title: '§ 28. Безособові речення', numbers: [...range(292, 300), { file: '301', label: '301а' }, { file: '301-2', label: '301б' }, ...range(302, 306)] },
      { title: '§ 29. Називні речення', numbers: [...range(307, 316)] },
      { title: '§ 30. Повні і неповні речення', numbers: [...range(317, 332)] },
      { title: '§ 31. Узагальнення вивченого з теми «Односкладне речення. Повне і неповне речення»', numbers: [333, { file: '334', label: '334а' }, { file: '334-2', label: '334б' }, ...range(335, 338), { file: '339', label: '339а' }, { file: '339-2', label: '339б' }, { file: '340', label: '340а' }, { file: '340-2', label: '340б' }] },
    ] },
    { title: 'Речення з однорідними членами', topics: [
      { title: '§ 32. Однорідні члени речення', numbers: [...range(341, 348)] },
      { title: '§ 33. Кома між однорідними членами речення', numbers: [...range(349, 353), { file: '354', label: '354а' }, { file: '354-2', label: '354б' }, ...range(355, 361)] },
      { title: '§ 34. Однорідні й неоднорідні означення', numbers: [...range(362, 371)] },
      { title: '§ 35. Узагальнювальні слова в реченнях з однорідними членами', numbers: [...range(372, 375), { file: '376', label: '376а' }, { file: '376-2', label: '376б' }, ...range(377, 387)] },
      { title: '§ 36. Типові помилки під час побудови речень з однорідними членами', numbers: [...range(388, 394), { file: '395', label: '395а' }, { file: '395-2', label: '395б' }] },
    ] },
    { title: 'Речення із звертаннями, вставними словами (сполученнями слів, реченнями)', topics: [
      { title: '§ 37. Звертання', numbers: [...range(396, 408)] },
      { title: '§ 38. Вставні слова (сполучення слів, речення)', numbers: [...range(409, 419), { file: '420', label: '420а' }, { file: '420-2', label: '420б' }, 421] },
      { title: '§ 39. Узагальнення вивченого з тем «Речення з однорідними членами» та «Речення із звертаннями, вставними словами (сполученнями слів, реченнями)»', numbers: [{ file: '422', label: '422а' }, { file: '422-2', label: '422б' }, 423, 424, { file: '425', label: '425а' }, { file: '425-2', label: '425б' }, 426, 427, { file: '428', label: '428а' }, { file: '428-2', label: '428б' }, { file: '428-3', label: '428в' }] },
    ] },
    { title: 'Речення з відокремленими членами', topics: [
      { title: '§ 40. Відокремлені означення', numbers: [...range(429, 448)] },
      { title: '§ 41. Відокремлені прикладки', numbers: [...range(449, 454), { file: '455', label: '455а' }, { file: '455-2', label: '455б' }, ...range(456, 463)] },
      { title: '§ 42. Відокремлені обставини', numbers: [...range(464, 468), { file: '469', label: '469а' }, { file: '469-2', label: '469б' }, 470, 471, { file: '472', label: '472а' }, { file: '472-2', label: '472б' }, 473, { file: '474', label: '474а' }, { file: '474-2', label: '474б' }, ...range(475, 480)] },
      { title: '§ 43. Відокремлені додатки', numbers: [...range(481, 485), { file: '486', label: '486а' }, { file: '486-2', label: '486б' }, ...range(487, 490), { file: '491', label: '491а' }, { file: '491-2', label: '491б' }, 492] },
      { title: '§ 44. Відокремлені уточнювальні члени речення', numbers: [...range(493, 500)] },
      { title: '§ 45. Узагальнення вивченого з теми «Речення з відокремленими членами»', numbers: [...range(501, 506), { file: '507', label: '507а' }, { file: '507-2', label: '507б' }] },
    ] },
    ],
  },
  {
    rozdil: 'Узагальнення та систематизація вивченого',
    paragraphs: [
    { title: '', topics: [
      { title: '§ 46. Словосполучення і речення. Члени речення. Типи речень', numbers: [508, 509, { file: '510', label: '510а' }, { file: '510-2', label: '510б' }, ...range(511, 515)] },
      { title: '§ 47. Розділові знаки в простому ускладненому реченні', numbers: [...range(516, 524)] },
    ] },
    ],
  },
  {
    rozdil: 'Уроки розвитку мовлення',
    paragraphs: [
    { title: '', topics: [
      { title: 'Теми 1–21. Уроки розвитку мовлення', numbers: [{ file: '525', label: '525а' }, { file: '525-2', label: '525б' }, { file: '526', label: '526а' }, { file: '526-2', label: '526б' }, 527, 528, { file: '529', label: '529а' }, { file: '529-2', label: '529б' }, { file: '530', label: '530а' }, { file: '530-2', label: '530б' }, 531, { file: '532', label: '532а' }, { file: '532-2', label: '532б' }, ...range(533, 536), { file: '537', label: '537а' }, { file: '537-2', label: '537б' }, ...range(538, 542), { file: '543', label: '543а' }, { file: '543-2', label: '543б' }, 544, 545, { file: '546', label: '546а' }, { file: '546-2', label: '546б' }, 547, { file: '548', label: '548а' }, { file: '548-2', label: '548б' }, 549, { file: '550', label: '550а' }, { file: '550-2', label: '550б' }, { file: '551', label: '551а' }, { file: '551-2', label: '551б' }, { file: '551-3', label: '551в' }, { file: '552', label: '552а' }, { file: '552-2', label: '552б' }, { file: '552-3', label: '552в' }, { file: '552-4', label: '552г' }, { file: '552-5', label: '552д' }, { file: '553', label: '553а' }, { file: '553-2', label: '553б' }, { file: '554', label: '554а' }, { file: '554-2', label: '554б' }, 555, { file: '556', label: '556а' }, { file: '556-2', label: '556б' }, 557, { file: '558', label: '558а' }, { file: '558-2', label: '558б' }, { file: '558-3', label: '558в' }, 559, { file: '560', label: '560а' }, { file: '560-2', label: '560б' }, 561, { file: '562', label: '562а' }, { file: '562-2', label: '562б' }, { file: '563', label: '563а' }, { file: '563-2', label: '563б' }, { file: '564', label: '564а' }, { file: '564-2', label: '564б' }, 565, 566, { file: '567', label: '567а' }, { file: '567-2', label: '567б' }, { file: '568', label: '568а' }, { file: '568-2', label: '568б' }, 569, { file: '570', label: '570а' }, { file: '570-2', label: '570б' }, 571, { file: '572', label: '572а' }, { file: '572-2', label: '572б' }, { file: '572-3', label: '572в' }, 573, { file: '574', label: '574а' }, { file: '574-2', label: '574б' }, { file: '574-3', label: '574в' }, { file: '574-4', label: '574г' }, 575, { file: '576', label: '576а' }, { file: '576-2', label: '576б' }, { file: '577', label: '577а' }, { file: '577-2', label: '577б' }, { file: '578', label: '578а' }, { file: '578-2', label: '578б' }, 579, { file: '580', label: '580а' }, { file: '580-2', label: '580б' }, 581, { file: '582', label: '582а' }, { file: '582-2', label: '582б' }, { file: '583', label: '583а' }, { file: '583-2', label: '583б' }] },
    ] },
    ],
  },
  {
    rozdil: 'Рубрики підручника',
    paragraphs: [
    { title: '', topics: [
      { title: 'Проєкт', collapsed: true, numbers: [{ file: 'proekt/proekt-stor-7', label: 'Стор. 7а' }, { file: 'proekt/proekt-stor-7-2', label: 'Стор. 7б' }, { file: 'proekt/proekt-stor-35', label: 'Стор. 35а' }, { file: 'proekt/proekt-stor-35-2', label: 'Стор. 35б' }, { file: 'proekt/proekt-stor-68', label: 'Стор. 68а' }, { file: 'proekt/proekt-stor-68-2', label: 'Стор. 68б' }, { file: 'proekt/proekt-stor-139', label: 'Стор. 139а' }, { file: 'proekt/proekt-stor-139-2', label: 'Стор. 139б' }, { file: 'proekt/proekt-stor-139-3', label: 'Стор. 139в' }, { file: 'proekt/proekt-stor-261', label: 'Стор. 261а' }, { file: 'proekt/proekt-stor-261-2', label: 'Стор. 261б' }, { file: 'proekt/proekt-stor-270', label: 'Стор. 270а' }, { file: 'proekt/proekt-stor-270-2', label: 'Стор. 270б' }] },
      { title: 'Культура мовлення', collapsed: true, numbers: [{ file: 'kultura-movlennya/kultura-movlennya-stor-36', label: 'Стор. 36' }, { file: 'kultura-movlennya/kultura-movlennya-stor-72', label: 'Стор. 72' }, { file: 'kultura-movlennya/kultura-movlennya-stor-111', label: 'Стор. 111' }, { file: 'kultura-movlennya/kultura-movlennya-stor-143', label: 'Стор. 143' }, { file: 'kultura-movlennya/kultura-movlennya-stor-170', label: 'Стор. 170а' }, { file: 'kultura-movlennya/kultura-movlennya-stor-170-2', label: 'Стор. 170б' }] },
      { title: 'Моя сторінка', collapsed: true, numbers: [{ file: 'moya-storinka/moya-storinka-stor-8', label: 'Стор. 8' }, { file: 'moya-storinka/moya-storinka-stor-37', label: 'Стор. 37' }, { file: 'moya-storinka/moya-storinka-stor-73', label: 'Стор. 73' }, { file: 'moya-storinka/moya-storinka-stor-112', label: 'Стор. 112' }, { file: 'moya-storinka/moya-storinka-stor-144', label: 'Стор. 144а' }, { file: 'moya-storinka/moya-storinka-stor-144-2', label: 'Стор. 144б' }, { file: 'moya-storinka/moya-storinka-stor-171', label: 'Стор. 171' }, { file: 'moya-storinka/moya-storinka-stor-189', label: 'Стор. 189' }, { file: 'moya-storinka/moya-storinka-stor-223', label: 'Стор. 223' }] },
      { title: 'І таке буває', collapsed: true, numbers: [{ file: 'i-take-buvaye/i-take-buvaye-stor-102', label: 'Стор. 102' }, { file: 'i-take-buvaye/i-take-buvaye-stor-130', label: 'Стор. 130' }] },
    ] },
    ],
  },
];

// Завдань у книзі (вправи + рубрики) — для факту в BookHero; кнопок більше, бо довгі розв’язки розбиті.
export const exercisesCount = 604;
