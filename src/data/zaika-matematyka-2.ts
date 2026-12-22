// Дані книги «Математика, 2 клас» — Антоніна Заїка, Світлана Тарнавська.
// Видання 2025, посторінково: с. 4–143 (140 стор. = 280 картинок, розбитих сторінок 140: N.webp «Nа» + N-2.webp «Nб»).
// Картинки в 2025/. Сверено: 0/0/0 vs 280 файлів.
// Згенеровано scripts/gdz/gen_zaika_skvortsova_mat2.py.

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
    rozdil: 'Повторення вивченого за 1 клас',
    paragraphs: [
    { title: '', topics: [
      { title: 'Повторення вивченого за 1 клас', numbers: [{ file: '4', label: '4а' }, { file: '4-2', label: '4б' }] },
      { title: 'Нумерація чисел першої сотні', numbers: [{ file: '5', label: '5а' }, { file: '5-2', label: '5б' }] },
      { title: 'Одноцифрові і двоцифрові числа', numbers: [{ file: '6', label: '6а' }, { file: '6-2', label: '6б' }] },
      { title: 'Порівняння чисел', numbers: [{ file: '7', label: '7а' }, { file: '7-2', label: '7б' }] },
      { title: 'Назви чисел під час додавання', numbers: [{ file: '8', label: '8а' }, { file: '8-2', label: '8б' }] },
      { title: 'Назви чисел під час віднімання', numbers: [{ file: '9', label: '9а' }, { file: '9-2', label: '9б' }] },
      { title: 'Додавання і віднімання чисел', numbers: [{ file: '10', label: '10а' }, { file: '10-2', label: '10б' }] },
      { title: 'Взаємозв’язок додавання і віднімання', numbers: [{ file: '11', label: '11а' }, { file: '11-2', label: '11б' }] },
      { title: 'Способи додавання і віднімання чисел', numbers: [{ file: '12', label: '12а' }, { file: '12-2', label: '12б' }] },
      { title: 'Додавання чисел виду 17 + 3', numbers: [{ file: '13', label: '13а' }, { file: '13-2', label: '13б' }] },
      { title: 'Ламана. Довжина ламаної', numbers: [{ file: '14', label: '14а' }, { file: '14-2', label: '14б' }] },
      { title: 'Знаходження невідомого доданка', numbers: [{ file: '15', label: '15а' }, { file: '15-2', label: '15б' }] },
      { title: 'Вирази. Рівності. Нерівності', numbers: [{ file: '16', label: '16а' }, { file: '16-2', label: '16б' }] },
      { title: 'Довжина. Одиниці вимірювання довжини', numbers: [{ file: '17', label: '17а' }, { file: '17-2', label: '17б' }] },
      { title: 'Завдання Бджілки-трудівниці', numbers: [{ file: '18', label: '18а' }, { file: '18-2', label: '18б' }, { file: '19', label: '19а' }, { file: '19-2', label: '19б' }] },
      { title: 'Етапи роботи над задачею', numbers: [{ file: '20', label: '20а' }, { file: '20-2', label: '20б' }] },
      { title: 'Місткість. Літр', numbers: [{ file: '21', label: '21а' }, { file: '21-2', label: '21б' }] },
      { title: 'Віднімання чисел виду 40 – 8', numbers: [{ file: '22', label: '22а' }, { file: '22-2', label: '22б' }] },
      { title: 'Маса. Центнер', numbers: [{ file: '23', label: '23а' }, { file: '23-2', label: '23б' }] },
      { title: 'Обчислення виразів на 2 дії', numbers: [{ file: '24', label: '24а' }, { file: '24-2', label: '24б' }] },
      { title: 'Порядок виконання дій у виразах', numbers: [{ file: '25', label: '25а' }, { file: '25-2', label: '25б' }] },
      { title: 'Знаходження невідомого зменшуваного', numbers: [{ file: '26', label: '26а' }, { file: '26-2', label: '26б' }] },
      { title: 'Дужки у виразах', numbers: [{ file: '27', label: '27а' }, { file: '27-2', label: '27б' }] },
      { title: 'Сполучний закон додавання', numbers: [{ file: '28', label: '28а' }, { file: '28-2', label: '28б' }] },
      { title: 'Додавання чисел виду 45 + 23', numbers: [{ file: '29', label: '29а' }, { file: '29-2', label: '29б' }] },
      { title: 'Віднімання чисел виду 45 – 23', numbers: [{ file: '30', label: '30а' }, { file: '30-2', label: '30б' }] },
      { title: 'Рік. Місяць', numbers: [{ file: '31', label: '31а' }, { file: '31-2', label: '31б' }] },
      { title: 'Завдання Бджілки-трудівниці', numbers: [{ file: '32', label: '32а' }, { file: '32-2', label: '32б' }] },
    ] },
    ],
  },
  {
    rozdil: 'Властивості додавання і віднімання',
    paragraphs: [
    { title: '', topics: [
      { title: 'Додавання суми до числа', numbers: [{ file: '33', label: '33а' }, { file: '33-2', label: '33б' }] },
      { title: 'Вирази зі змінною', numbers: [{ file: '34', label: '34а' }, { file: '34-2', label: '34б' }] },
      { title: 'Додавання числа до суми', numbers: [{ file: '35', label: '35а' }, { file: '35-2', label: '35б' }] },
      { title: 'Круглі числа. Округлення', numbers: [{ file: '36', label: '36а' }, { file: '36-2', label: '36б' }] },
      { title: 'Зміна суми від зміни доданка', numbers: [{ file: '37', label: '37а' }, { file: '37-2', label: '37б' }, { file: '38', label: '38а' }, { file: '38-2', label: '38б' }] },
      { title: 'Додавання чисел виду 28 + 2, 75 + 15', numbers: [{ file: '39', label: '39а' }, { file: '39-2', label: '39б' }] },
      { title: 'Віднімання числа від суми', numbers: [{ file: '40', label: '40а' }, { file: '40-2', label: '40б' }] },
      { title: 'Віднімання чисел', numbers: [{ file: '41', label: '41а' }, { file: '41-2', label: '41б' }] },
      { title: 'Віднімання суми від числа', numbers: [{ file: '42', label: '42а' }, { file: '42-2', label: '42б' }] },
      { title: 'Віднімання чисел виду 40 – 18', numbers: [{ file: '43', label: '43а' }, { file: '43-2', label: '43б' }] },
      { title: 'Завдання Бджілки-трудівниці', numbers: [{ file: '44', label: '44а' }, { file: '44-2', label: '44б' }] },
    ] },
    ],
  },
  {
    rozdil: 'Табличне додавання і віднімання в межах 20. Многокутник',
    paragraphs: [
    { title: '', topics: [
      { title: 'Доповнення до круглого числа', numbers: [{ file: '45', label: '45а' }, { file: '45-2', label: '45б' }] },
      { title: 'Додавання чисел виду 9 + а', numbers: [{ file: '46', label: '46а' }, { file: '46-2', label: '46б' }] },
      { title: 'Додавання чисел виду 8 + а', numbers: [{ file: '47', label: '47а' }, { file: '47-2', label: '47б' }] },
      { title: 'Додавання чисел виду 7 + а', numbers: [{ file: '48', label: '48а' }, { file: '48-2', label: '48б' }] },
      { title: 'Обчислення значень виразів', numbers: [{ file: '49', label: '49а' }, { file: '49-2', label: '49б' }] },
      { title: 'Додавання чисел виду 6 + а, 5 + а', numbers: [{ file: '50', label: '50а' }, { file: '50-2', label: '50б' }] },
      { title: 'Додавання чисел виду 4 + а, 3 + а, 2 + а', numbers: [{ file: '51', label: '51а' }, { file: '51-2', label: '51б' }] },
      { title: 'Кут. Прямий кут', numbers: [{ file: '52', label: '52а' }, { file: '52-2', label: '52б' }] },
      { title: 'Побудова прямого кута', numbers: [{ file: '53', label: '53а' }, { file: '53-2', label: '53б' }] },
      { title: 'Таблиця Піфагора (додавання і віднімання)', numbers: [{ file: '54', label: '54а' }, { file: '54-2', label: '54б' }] },
      { title: 'Розв’язування задач', numbers: [{ file: '55', label: '55а' }, { file: '55-2', label: '55б' }, { file: '56', label: '56а' }, { file: '56-2', label: '56б' }] },
      { title: 'Повільно, швидко. Віднімання чисел виду 11 – а', numbers: [{ file: '57', label: '57а' }, { file: '57-2', label: '57б' }] },
      { title: 'Віднімання чисел виду 12 – а', numbers: [{ file: '58', label: '58а' }, { file: '58-2', label: '58б' }] },
      { title: 'Віднімання чисел виду 13 – а', numbers: [{ file: '59', label: '59а' }, { file: '59-2', label: '59б' }] },
      { title: 'Віднімання чисел виду 14 – а', numbers: [{ file: '60', label: '60а' }, { file: '60-2', label: '60б' }] },
      { title: 'Многокутник. Його елементи', numbers: [{ file: '61', label: '61а' }, { file: '61-2', label: '61б' }] },
      { title: 'Віднімання чисел виду 15 – а', numbers: [{ file: '62', label: '62а' }, { file: '62-2', label: '62б' }] },
      { title: 'Віднімання чисел виду 16 – а', numbers: [{ file: '63', label: '63а' }, { file: '63-2', label: '63б' }] },
      { title: 'Віднімання чисел виду 17 – а, 18 – а', numbers: [{ file: '64', label: '64а' }, { file: '64-2', label: '64б' }] },
      { title: 'Периметр многокутника', numbers: [{ file: '65', label: '65а' }, { file: '65-2', label: '65б' }] },
      { title: 'Зміна різниці від зміни зменшуваного', numbers: [{ file: '66', label: '66а' }, { file: '66-2', label: '66б' }] },
      { title: 'Зміна різниці від зміни від’ємника', numbers: [{ file: '67', label: '67а' }, { file: '67-2', label: '67б' }] },
      { title: 'Перевірка результату додавання', numbers: [{ file: '68', label: '68а' }, { file: '68-2', label: '68б' }] },
      { title: 'Перевірка результату віднімання', numbers: [{ file: '69', label: '69а' }, { file: '69-2', label: '69б' }] },
      { title: 'Завдання Бджілки-трудівниці', numbers: [{ file: '70', label: '70а' }, { file: '70-2', label: '70б' }] },
      { title: 'Знаходження невідомого від’ємника', numbers: [{ file: '71', label: '71а' }, { file: '71-2', label: '71б' }] },
      { title: 'Складена задача', numbers: [{ file: '72', label: '72а' }, { file: '72-2', label: '72б' }] },
      { title: 'Прямокутник', numbers: [{ file: '73', label: '73а' }, { file: '73-2', label: '73б' }] },
      { title: 'Квадрат', numbers: [{ file: '74', label: '74а' }, { file: '74-2', label: '74б' }] },
    ] },
    ],
  },
  {
    rozdil: 'Додавання і віднімання з переходом через розряд. Величини',
    paragraphs: [
    { title: '', topics: [
      { title: 'Додавання чисел виду 45 + 7', numbers: [{ file: '75', label: '75а' }, { file: '75-2', label: '75б' }] },
      { title: 'Властивості арифметичних дій', numbers: [{ file: '76', label: '76а' }, { file: '76-2', label: '76б' }] },
      { title: 'Віднімання чисел виду 45 – 7', numbers: [{ file: '77', label: '77а' }, { file: '77-2', label: '77б' }] },
      { title: 'Діаграми', numbers: [{ file: '78', label: '78а' }, { file: '78-2', label: '78б' }] },
      { title: 'Додавання чисел виду 45 + 27', numbers: [{ file: '79', label: '79а' }, { file: '79-2', label: '79б' }] },
      { title: 'Обчислення значень виразів зі змінною', numbers: [{ file: '80', label: '80а' }, { file: '80-2', label: '80б' }] },
      { title: 'Віднімання чисел виду 45 – 27', numbers: [{ file: '81', label: '81а' }, { file: '81-2', label: '81б' }] },
      { title: 'Розв’язування задач', numbers: [{ file: '82', label: '82а' }, { file: '82-2', label: '82б' }] },
      { title: 'Завдання Бджілки-трудівниці', numbers: [{ file: '83', label: '83а' }, { file: '83-2', label: '83б' }] },
      { title: 'Коло. Круг', numbers: [{ file: '84', label: '84а' }, { file: '84-2', label: '84б' }] },
      { title: 'Центр кола, круга', numbers: [{ file: '85', label: '85а' }, { file: '85-2', label: '85б' }] },
      { title: 'Визначення часу за годинником', numbers: [{ file: '86', label: '86а' }, { file: '86-2', label: '86б' }] },
      { title: 'Радіус кола. Обчислення значень виразів', numbers: [{ file: '87', label: '87а' }, { file: '87-2', label: '87б' }] },
      { title: 'Вирази на 2–3 дії з дужками й без дужок', numbers: [{ file: '88', label: '88а' }, { file: '88-2', label: '88б' }] },
      { title: 'Діаметр кола. Обчислення', numbers: [{ file: '89', label: '89а' }, { file: '89-2', label: '89б' }] },
      { title: 'Завдання Бджілки-трудівниці', numbers: [{ file: '90', label: '90а' }, { file: '90-2', label: '90б' }] },
    ] },
    ],
  },
  {
    rozdil: 'Множення і ділення',
    paragraphs: [
    { title: '', topics: [
      { title: 'Додавання однакових чисел', numbers: [{ file: '91', label: '91а' }, { file: '91-2', label: '91б' }] },
      { title: 'Множення. Запис множення', numbers: [{ file: '92', label: '92а' }, { file: '92-2', label: '92б' }] },
      { title: 'Назви чисел під час множення', numbers: [{ file: '93', label: '93а' }, { file: '93-2', label: '93б' }] },
      { title: 'Множення числа 10', numbers: [{ file: '94', label: '94а' }, { file: '94-2', label: '94б' }] },
      { title: 'Переставний закон множення', numbers: [{ file: '95', label: '95а' }, { file: '95-2', label: '95б' }] },
      { title: 'Обчислення значень виразів', numbers: [{ file: '96', label: '96а' }, { file: '96-2', label: '96б' }] },
      { title: 'Ділення. Запис ділення', numbers: [{ file: '97', label: '97а' }, { file: '97-2', label: '97б' }] },
      { title: 'Види ділення', numbers: [{ file: '98', label: '98а' }, { file: '98-2', label: '98б' }] },
      { title: 'Зв’язок множення і ділення', numbers: [{ file: '99', label: '99а' }, { file: '99-2', label: '99б' }] },
      { title: 'Назви чисел під час ділення', numbers: [{ file: '100', label: '100а' }, { file: '100-2', label: '100б' }] },
    ] },
    ],
  },
  {
    rozdil: 'Табличне множення і ділення',
    paragraphs: [
    { title: '', topics: [
      { title: 'Множення чисел виду 2 · а, а · 2', numbers: [{ file: '101', label: '101а' }, { file: '101-2', label: '101б' }] },
      { title: 'Ділення чисел виду а : 2', numbers: [{ file: '102', label: '102а' }, { file: '102-2', label: '102б' }] },
      { title: 'Окремі випадки ділення. Порядок дій', numbers: [{ file: '103', label: '103а' }, { file: '103-2', label: '103б' }] },
      { title: 'Множення чисел виду 3 · а, а · 3', numbers: [{ file: '104', label: '104а' }, { file: '104-2', label: '104б' }] },
      { title: 'Ділення чисел виду а : 3', numbers: [{ file: '105', label: '105а' }, { file: '105-2', label: '105б' }] },
      { title: 'Завдання Бджілки-трудівниці', numbers: [{ file: '106', label: '106а' }, { file: '106-2', label: '106б' }] },
      { title: 'Множення чисел виду 4 · а, а · 4', numbers: [{ file: '107', label: '107а' }, { file: '107-2', label: '107б' }] },
      { title: 'Периметр прямокутника', numbers: [{ file: '108', label: '108а' }, { file: '108-2', label: '108б' }] },
      { title: 'Периметр квадрата', numbers: [{ file: '109', label: '109а' }, { file: '109-2', label: '109б' }] },
      { title: 'Ділення чисел виду а : 4', numbers: [{ file: '110', label: '110а' }, { file: '110-2', label: '110б' }] },
      { title: 'Збільшення числа в кілька разів', numbers: [{ file: '111', label: '111а' }, { file: '111-2', label: '111б' }] },
      { title: 'Множення чисел виду 5 · а, а · 5', numbers: [{ file: '112', label: '112а' }, { file: '112-2', label: '112б' }] },
      { title: 'Ділення чисел виду а : 5. Зменшення числа в кілька разів', numbers: [{ file: '113', label: '113а' }, { file: '113-2', label: '113б' }] },
      { title: 'Кратне порівняння чисел', numbers: [{ file: '114', label: '114а' }, { file: '114-2', label: '114б' }] },
      { title: 'Перевірка результату множення', numbers: [{ file: '115', label: '115а' }, { file: '115-2', label: '115б' }] },
      { title: 'Знаходження невідомого множника', numbers: [{ file: '116', label: '116а' }, { file: '116-2', label: '116б' }] },
      { title: 'Знаходження невідомого діленого', numbers: [{ file: '117', label: '117а' }, { file: '117-2', label: '117б' }] },
      { title: 'Завдання Бджілки-трудівниці', numbers: [{ file: '118', label: '118а' }, { file: '118-2', label: '118б' }] },
      { title: 'Розв’язування задач різними способами', numbers: [{ file: '119', label: '119а' }, { file: '119-2', label: '119б' }] },
      { title: 'Знаходження невідомого дільника', numbers: [{ file: '120', label: '120а' }, { file: '120-2', label: '120б' }] },
      { title: 'Множення чисел виду 6 · а, а · 6', numbers: [{ file: '121', label: '121а' }, { file: '121-2', label: '121б' }] },
      { title: 'Ділення чисел виду а : 6', numbers: [{ file: '122', label: '122а' }, { file: '122-2', label: '122б' }] },
      { title: 'Обчислення. Розв’язування задач', numbers: [{ file: '123', label: '123а' }, { file: '123-2', label: '123б' }] },
      { title: 'Множення чисел виду 7 · а, а · 7', numbers: [{ file: '124', label: '124а' }, { file: '124-2', label: '124б' }] },
      { title: 'Ділення чисел виду а : 7. Перевірка результату ділення', numbers: [{ file: '125', label: '125а' }, { file: '125-2', label: '125б' }] },
      { title: 'Множення чисел виду 8 · а, а · 8', numbers: [{ file: '126', label: '126а' }, { file: '126-2', label: '126б' }] },
      { title: 'Ділення чисел виду а : 8', numbers: [{ file: '127', label: '127а' }, { file: '127-2', label: '127б' }] },
      { title: 'Обчислення. Розв’язування задач', numbers: [{ file: '128', label: '128а' }, { file: '128-2', label: '128б' }] },
      { title: 'Множення чисел виду 9 · а, а · 9', numbers: [{ file: '129', label: '129а' }, { file: '129-2', label: '129б' }] },
      { title: 'Ділення чисел виду а : 9', numbers: [{ file: '130', label: '130а' }, { file: '130-2', label: '130б' }] },
      { title: 'Ділення чисел виду а : 10', numbers: [{ file: '131', label: '131а' }, { file: '131-2', label: '131б' }] },
      { title: 'Ділення нуля. Неможливість ділення на нуль', numbers: [{ file: '132', label: '132а' }, { file: '132-2', label: '132б' }] },
      { title: 'Задачі на 3 дії', numbers: [{ file: '133', label: '133а' }, { file: '133-2', label: '133б' }] },
      { title: 'Розв’язування задач', numbers: [{ file: '134', label: '134а' }, { file: '134-2', label: '134б' }, { file: '135', label: '135а' }, { file: '135-2', label: '135б' }] },
    ] },
    ],
  },
  {
    rozdil: 'Тренувальні вправи',
    paragraphs: [
    { title: '', topics: [
      { title: 'Додавання і віднімання чисел', numbers: [{ file: '136', label: '136а' }, { file: '136-2', label: '136б' }] },
      { title: 'Множення і ділення чисел', numbers: [{ file: '137', label: '137а' }, { file: '137-2', label: '137б' }] },
      { title: 'Математичні вирази. Рівності. Нерівності', numbers: [{ file: '138', label: '138а' }, { file: '138-2', label: '138б' }] },
      { title: 'Геометричні фігури, тіла. Величини', numbers: [{ file: '139', label: '139а' }, { file: '139-2', label: '139б' }] },
    ] },
    ],
  },
  {
    rozdil: 'Мої математичні успіхи',
    paragraphs: [
    { title: '', topics: [
      { title: 'Мої математичні успіхи', numbers: [{ file: '140', label: '140а' }, { file: '140-2', label: '140б' }, { file: '141', label: '141а' }, { file: '141-2', label: '141б' }] },
    ] },
    ],
  },
  {
    rozdil: 'Довідничок з додаткових тем',
    paragraphs: [
    { title: '', topics: [
      { title: 'Довідничок з додаткових тем', numbers: [{ file: '142', label: '142а' }, { file: '142-2', label: '142б' }, { file: '143', label: '143а' }, { file: '143-2', label: '143б' }] },
    ] },
    ],
  },
];

export const exercisesCount = countOf(sections);
/** Сторінок підручника (кнопок більше: частину сторінок розбито на «а» і «б»). */
export const pagesCount = 140;
