// Дані книги «Математика, 5 клас» — Олександр Істер (НУШ, Генеза, 2022).
// Нумерація вправ суцільна (1…1826); групування по розділах/§ задане діапазонами
// із зміст.html (оновлення 30.11.2026); + блок «Для найдопитливіших» (dopytlyvi/).

export const meta = {
  author: 'Олександр Істер',
  publisher: 'Генеза',
  city: 'Київ',
  year: 2022,
  program: 'НУШ',
  grif: 'Рекомендовано Міністерством освіти і науки України',
  // Дата останньої зміни КОНТЕНТУ (додав/виправив картинки-розв’язки чи розділ),
  // а не правок верстки. Тягнеться у JSON-LD dateModified.
  updatedAt: '2026-11-30',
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
    rozdil: 'Повторюємо математику початкової школи',
    paragraphs: [
      {
        title: 'Повторення за курс початкової школи',
        topics: [
          { title: 'Числа, дії із числами', numbers: range(1, 50) },
          { title: 'Величини. Дії з величинами', numbers: range(51, 75) },
          { title: 'Числові та буквені вирази. Рівняння', numbers: range(76, 94) },
          { title: 'Геометричні фігури на площині', numbers: range(95, 113) },
        ],
      },
    ],
  },
  {
    rozdil: 'Розділ I. Натуральні числа і дії з ними. Геометричні фігури і величини',
    paragraphs: [
      {
        title: 'Натуральні числа і дії з ними',
        topics: [
          { title: '§ 1. Натуральні числа. Цифри. Число нуль. Десятковий запис натурального числа', numbers: range(114, 142) },
          { title: '§ 2. Порівняння натуральних чисел', numbers: range(143, 179) },
          { title: '§ 3. Округлення натуральних чисел', numbers: range(180, 199) },
          { title: '§ 4. Додавання натуральних чисел. Властивості додавання', numbers: range(200, 241) },
          { title: '§ 5. Віднімання натуральних чисел. Властивості віднімання', numbers: range(242, 291) },
          { title: '§ 6. Множення натуральних чисел', numbers: range(292, 326) },
          { title: '§ 7. Властивості множення', numbers: range(327, 356) },
          { title: '§ 8. Степінь натурального числа. Квадрат і куб натурального числа', numbers: range(357, 389) },
          { title: '§ 9. Ділення натуральних чисел', numbers: range(390, 419) },
          { title: '§ 10. Ділення з остачею', numbers: range(420, 440) },
          { title: '§ 11. Числові вирази. Буквені вирази та формули', numbers: range(441, 477) },
          { title: '§ 12. Рівняння', numbers: range(478, 518) },
          { title: '§ 13. Текстові задачі на рух', numbers: range(519, 548) },
          { title: '§ 14. Текстові задачі економічного змісту', numbers: range(549, 580) },
          { title: '§ 15. Задачі та вправи на всі дії з натуральними числами', numbers: range(581, 615) },
        ],
      },
      {
        title: 'Геометричні фігури і величини',
        topics: [
          { title: '§ 16. Відрізок. Довжина відрізка', numbers: range(616, 645) },
          { title: '§ 17. Промінь і пряма', numbers: range(646, 673) },
          { title: '§ 18. Координатний промінь. Шкала', numbers: range(674, 707) },
          { title: '§ 19. Лінійні та стовпчасті діаграми', numbers: range(708, 721) },
          { title: '§ 20. Кут. Види кутів', numbers: range(722, 752) },
          { title: '§ 21. Величина кута. Вимірювання і побудова кутів', numbers: range(753, 786) },
          { title: '§ 22. Трикутник і його периметр. Види трикутників', numbers: range(787, 822) },
          { title: '§ 23. Прямокутник. Квадрат', numbers: range(823, 846) },
          { title: '§ 24. Рівність фігур', numbers: range(847, 865) },
          { title: '§ 25. Площа прямокутника і квадрата', numbers: range(866, 918) },
        ],
      },
    ],
  },
  {
    rozdil: 'Розділ II. Подільність натуральних чисел',
    paragraphs: [
      {
        title: 'Подільність натуральних чисел',
        topics: [
          { title: '§ 26. Дільники і кратні натурального числа', numbers: range(919, 948) },
          { title: '§ 27. Ознаки подільності на 10, 5 і 2', numbers: range(949, 967) },
          { title: '§ 28. Ознаки подільності на 9 і 3', numbers: range(968, 987) },
          { title: '§ 29. Прості і складені числа', numbers: range(988, 1005) },
          { title: '§ 30. Розкладання чисел на прості множники', numbers: range(1006, 1019) },
          { title: '§ 31. Найбільший спільний дільник', numbers: range(1020, 1043) },
          { title: '§ 32. Найменше спільне кратне', numbers: range(1044, 1061) },
        ],
      },
    ],
  },
  {
    rozdil: 'Розділ III. Дробові числа і дії з ними',
    paragraphs: [
      {
        title: 'Звичайні дроби',
        topics: [
          { title: '§ 33. Звичайні дроби', numbers: range(1062, 1109) },
          { title: '§ 34. Дріб як частка двох натуральних чисел', numbers: range(1110, 1127) },
          { title: '§ 35. Порівняння звичайних дробів з однаковими знаменниками', numbers: range(1128, 1150) },
          { title: '§ 36. Правильні і неправильні дроби', numbers: range(1151, 1182) },
          { title: '§ 37. Мішані числа', numbers: range(1183, 1215) },
          { title: '§ 38. Додавання і віднімання звичайних дробів з однаковими знаменниками', numbers: range(1216, 1247) },
          { title: '§ 39. Додавання і віднімання мішаних чисел', numbers: range(1248, 1279) },
        ],
      },
      {
        title: 'Десяткові дроби',
        topics: [
          { title: '§ 40. Десятковий дріб. Запис десяткових дробів', numbers: range(1280, 1325) },
          { title: '§ 41. Порівняння десяткових дробів', numbers: range(1326, 1360) },
          { title: '§ 42. Округлення десяткових дробів', numbers: range(1361, 1385) },
          { title: '§ 43. Додавання і віднімання десяткових дробів', numbers: range(1386, 1457) },
          { title: '§ 44. Множення десяткових дробів', numbers: range(1458, 1500) },
          { title: '§ 45. Властивості множення. Окремі випадки множення', numbers: range(1501, 1533) },
          { title: '§ 46. Ділення десяткового дробу на натуральне число', numbers: range(1534, 1596) },
          { title: '§ 47. Ділення на десятковий дріб', numbers: range(1597, 1663) },
          { title: '§ 48. Середнє арифметичне. Середнє значення величини', numbers: range(1664, 1714) },
          { title: '§ 49. Задачі та вправи на всі дії з натуральними числами і десятковими дробами', numbers: range(1715, 1826) },
        ],
      },
    ],
  },
  {
    rozdil: 'Для найдопитливіших',
    paragraphs: [
      {
        title: '',
        topics: [
          {
            title: 'Для найдопитливіших',
            numbers: [{ file: 'dopytlyvi/1', label: '1' }, { file: 'dopytlyvi/2', label: '2' }, { file: 'dopytlyvi/3', label: '3' }, { file: 'dopytlyvi/4', label: '4' }, { file: 'dopytlyvi/5', label: '5' }, { file: 'dopytlyvi/6', label: '6' }, { file: 'dopytlyvi/7', label: '7' }, { file: 'dopytlyvi/8', label: '8' }, { file: 'dopytlyvi/9', label: '9' }, { file: 'dopytlyvi/10', label: '10' }, { file: 'dopytlyvi/11', label: '11' }, { file: 'dopytlyvi/12', label: '12' }, { file: 'dopytlyvi/13', label: '13' }, { file: 'dopytlyvi/14', label: '14' }, { file: 'dopytlyvi/15', label: '15' }, { file: 'dopytlyvi/16', label: '16' }, { file: 'dopytlyvi/17', label: '17' }, { file: 'dopytlyvi/18', label: '18' }, { file: 'dopytlyvi/19', label: '19' }, { file: 'dopytlyvi/20', label: '20' }, { file: 'dopytlyvi/21', label: '21' }, { file: 'dopytlyvi/22', label: '22' }, { file: 'dopytlyvi/23', label: '23' }, { file: 'dopytlyvi/24', label: '24' }, { file: 'dopytlyvi/25', label: '25' }],
            collapsed: true,
          },
        ],
      },
    ],
  },
];

// Плоский упорядкований список усіх номерів — для пошуку та навігації «← →».
export const exercises: ExItem[] = sections.flatMap((s) =>
  s.paragraphs.flatMap((p) => p.topics.flatMap((t) => t.numbers))
);

export const exercisesCount = exercises.length;
