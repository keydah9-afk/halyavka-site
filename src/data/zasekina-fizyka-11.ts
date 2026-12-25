// Фізика 11 клас Засєкіна 2019. Картинки: /images/11-klas/gdz-fizyka-zasekina/. Звірено: 0 missing / 0 extra / 0 dup vs 338 файлів.
// Згенеровано scripts/gdz/gen_fizyka_nove.py — руками не правити.

export const meta = {
  author: 'Тетяна Засєкіна, Дмитро Засєкін',
  publisher: 'УОВЦ «Оріон»',
  city: 'Київ',
  year: 2019,
  program: 'Рівень стандарту',
  grif: 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 12.04.2019 № 472)',
  updatedAt: '2026-12-25',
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

export const sections: Section[] = [
  {
    rozdil: 'Розділ 1. Електродинаміка',
    paragraphs: [
      { title: '', topics: [
        { title: '§ 1. Електромагнітна взаємодія. Закон Кулона', numbers: [{ file: 'kz-1', label: 'Пит.' }, '1.1', '1.2', '1.3', '1.4', '1.5', '1.6'] },
        { title: '§ 2. Електричне поле', numbers: [{ file: 'kz-2', label: 'Пит.' }, '2.1', '2.2', '2.3', '2.4', '2.5'] },
        { title: '§ 3. Провідники та діелектрики в електричному полі', numbers: [{ file: 'kz-3', label: 'Пит.' }] },
        { title: '§ 4. Робота з переміщення заряду в електричному полі', numbers: [{ file: 'kz-4', label: 'Пит.' }, '3.1', '3.2', '3.3', '3.4', '3.5'] },
        { title: '§ 5. Потенціал електричного поля', numbers: [{ file: 'kz-5', label: 'Пит.' }, '4.1', '4.2', '4.3'] },
        { title: '§ 6. Електроємність. Конденсатори', numbers: [{ file: 'kz-6', label: 'Пит.' }, { file: 'np-6', label: 'Проєкт' }, '5.1', '5.2', '5.3', '5.4', '5.5', '5.6'] },
        { title: 'Перевірте себе (§ 1–6)', numbers: [{ file: 'sp1-1', label: '№ 1' }, { file: 'sp1-2', label: '№ 2' }, { file: 'sp1-3', label: '№ 3' }, { file: 'sp1-4', label: '№ 4' }, { file: 'sp1-5', label: '№ 5' }, { file: 'sp1-6', label: '№ 6' }, { file: 'sp1-7', label: '№ 7' }, { file: 'sp1-8', label: '№ 8' }] },
        { title: '§ 7. Електричний струм. Закон Ома для однорідної ділянки кола', numbers: [{ file: 'kz-7', label: 'Пит.' }, { file: 'ez-7', label: 'Експ.' }, '6.1', '6.2', '6.3', '6.4', '6.5', '6.6', '6.7', '6.8', '6.9'] },
        { title: '§ 8. Електрорушійна сила. Закон Ома для повного кола', numbers: [{ file: 'kz-8', label: 'Пит.' }, { file: 'ez-8', label: 'Експ.' }, '7.1', '7.2', '7.3', '7.4', '7.5'] },
        { title: '§ 9. Робота й потужність електричного струму', numbers: [{ file: 'kz-9', label: 'Пит.' }, { file: 'np-9', label: 'Проєкт' }, '8.1', '8.2', '8.3', '8.4', '8.5', '8.6', '8.7', '8.8'] },
        { title: '§ 10. Електричний струм у металах', numbers: [{ file: 'kz-10', label: 'Пит.' }, { file: 'ez-10', label: 'Експ.' }, '9.1', '9.2', '9.3', '9.4'] },
        { title: '§ 11. Електричний струм у напівпровідниках', numbers: [{ file: 'kz-11', label: 'Пит.' }, { file: 'ez-11', label: 'Експ.' }] },
        { title: '§ 12. Електричний струм у рідинах', numbers: [{ file: 'kz-12', label: 'Пит.' }, { file: 'ez-12', label: 'Експ.' }, '10.1', '10.2', '10.3', '10.4', '10.5'] },
        { title: '§ 13. Електричний струм у газах', numbers: [{ file: 'kz-13', label: 'Пит.' }] },
        { title: 'Перевірте себе (§ 7–13)', numbers: [{ file: 'sp2-1', label: '№ 1' }, { file: 'sp2-2', label: '№ 2' }, { file: 'sp2-3', label: '№ 3' }, { file: 'sp2-4', label: '№ 4' }, { file: 'sp2-5', label: '№ 5' }, { file: 'sp2-6', label: '№ 6' }, { file: 'sp2-7', label: '№ 7' }, { file: 'sp2-8', label: '№ 8' }] },
        { title: '§ 14. Магнітна взаємодія. Закон Ампера', numbers: [{ file: 'kz-14', label: 'Пит.' }, { file: 'ez-14', label: 'Експ.' }, '11.1', '11.2', '11.3'] },
        { title: '§ 15. Дія магнітного поля', numbers: [{ file: 'kz-15', label: 'Пит.' }, { file: 'np-15', label: 'Проєкт' }, '12.1', '12.2', '12.3', '12.4', '12.5'] },
        { title: '§ 16. Електромагнітна індукція', numbers: [{ file: 'kz-16', label: 'Пит.' }, '13.1', '13.2', '13.3', '13.4', '13.5'] },
        { title: '§ 17. Самоіндукція', numbers: [{ file: 'kz-17', label: 'Пит.' }, { file: 'ez-17', label: 'Експ.' }, { file: 'np-17', label: 'Проєкт' }, '14.1', '14.2', '14.3', '14.4', '14.5', '14.6'] },
        { title: 'Перевірте себе (§ 14–17)', numbers: [{ file: 'sp3-1', label: '№ 1' }, { file: 'sp3-2', label: '№ 2' }, { file: 'sp3-3', label: '№ 3' }, { file: 'sp3-4', label: '№ 4' }, { file: 'sp3-5', label: '№ 5' }, { file: 'sp3-6', label: '№ 6' }, { file: 'sp3-7', label: '№ 7' }, { file: 'sp3-8', label: '№ 8' }] },
        { title: 'Практикум', numbers: [{ file: 'er-1', label: '№ 1' }, { file: 'er-2', label: '№ 2' }, { file: 'er-3', label: '№ 3' }] },
      ] },
    ],
  },
  {
    rozdil: 'Розділ 2. Коливання та хвилі',
    paragraphs: [
      { title: '', topics: [
        { title: '§ 18. Механічні коливання', numbers: [{ file: 'kz-18', label: 'Пит.' }] },
        { title: '§ 19. Гармонічні коливання', numbers: [{ file: 'kz-19', label: 'Пит.' }, '15.1', '15.2', '15.3', '15.4', '15.5', '15.6', '15.7', '15.8'] },
        { title: '§ 20. Перетворення енергії в гармонічних коливаннях', numbers: [{ file: 'kz-20', label: 'Пит.' }, '16.1', '16.2', '16.3', '16.4', '16.5', '16.6'] },
        { title: '§ 21. Маятники', numbers: [{ file: 'kz-21', label: 'Пит.' }, { file: 'ez-21', label: 'Експ.' }, '17.1', '17.2', '17.3', '17.4', '17.5', '17.6', '17.7'] },
        { title: '§ 22. Вимушені коливання. Резонанс. Автоколивання', numbers: [{ file: 'kz-22', label: 'Пит.' }] },
        { title: '§ 23. Механічні хвилі', numbers: [{ file: 'kz-23', label: 'Пит.' }] },
        { title: 'Перевірте себе (§ 18–23)', numbers: [{ file: 'sp4-1', label: '№ 1' }, { file: 'sp4-2', label: '№ 2' }, { file: 'sp4-3', label: '№ 3' }, { file: 'sp4-4', label: '№ 4' }, { file: 'sp4-5', label: '№ 5' }, { file: 'sp4-6', label: '№ 6' }, { file: 'sp4-7', label: '№ 7' }, { file: 'sp4-8', label: '№ 8' }] },
        { title: '§ 24. Вільні електромагнітні коливання', numbers: [{ file: 'kz-24', label: 'Пит.' }, '18.1', '18.2', '18.3', '18.4', '18.5', '18.6', '18.7'] },
        { title: '§ 25. Змінний струм', numbers: [{ file: 'kz-25', label: 'Пит.' }, '19.1', '19.2', '19.3', '19.4', '19.5'] },
        { title: '§ 26. Активні та реактивні навантаження в електричному колі змінного струму', numbers: [{ file: 'kz-26', label: 'Пит.' }, '20.1', '20.2', '20.3', '20.4', '20.5'] },
        { title: '§ 27. Трансформатор', numbers: [{ file: 'kz-27', label: 'Пит.' }, { file: 'np-27', label: 'Проєкт' }, '21.1', '21.2', '21.3', '21.4', '21.5'] },
        { title: '§ 28. Електромагнітні хвилі', numbers: [{ file: 'kz-28', label: 'Пит.' }, { file: 'np-28', label: 'Проєкт' }, '22.1', '22.2', '22.3'] },
        { title: 'Перевірте себе (§ 24–28)', numbers: [{ file: 'sp5-1', label: '№ 1' }, { file: 'sp5-2', label: '№ 2' }, { file: 'sp5-3', label: '№ 3' }, { file: 'sp5-4', label: '№ 4' }, { file: 'sp5-5', label: '№ 5' }, { file: 'sp5-6', label: '№ 6' }, { file: 'sp5-7', label: '№ 7' }, { file: 'sp5-8', label: '№ 8' }] },
        { title: '§ 29. Інтерференція світла', numbers: [{ file: 'kz-29', label: 'Пит.' }, '23.1', '23.2', '23.3', '23.4', '23.5', '23.6'] },
        { title: '§ 30. Дифракція світла', numbers: [{ file: 'kz-30', label: 'Пит.' }, { file: 'ez-30', label: 'Експ.' }, '24.1', '24.2', '24.3', '24.4'] },
        { title: '§ 31. Дисперсія світла', numbers: [{ file: 'kz-31', label: 'Пит.' }] },
        { title: '§ 32. Поляризація світла', numbers: [{ file: 'kz-32', label: 'Пит.' }] },
        { title: '§ 33. Відбиття й заломлення світла', numbers: [{ file: 'kz-33', label: 'Пит.' }, '25.1', '25.2', '25.3', '25.4', '25.5', '25.6', '25.7'] },
        { title: '§ 34. Лінзи. Оптичні прилади та системи', numbers: [{ file: 'kz-34', label: 'Пит.' }, '26.1', '26.2', '26.3', '26.4', '26.5'] },
        { title: 'Перевірте себе (§ 29–34)', numbers: [{ file: 'sp6-1', label: '№ 1' }, { file: 'sp6-2', label: '№ 2' }, { file: 'sp6-3', label: '№ 3' }, { file: 'sp6-4', label: '№ 4' }, { file: 'sp6-5', label: '№ 5' }, { file: 'sp6-6', label: '№ 6' }, { file: 'sp6-7', label: '№ 7' }, { file: 'sp6-8', label: '№ 8' }] },
        { title: 'Практикум', numbers: [{ file: 'er-4', label: '№ 4' }, { file: 'er-5', label: '№ 5' }] },
      ] },
    ],
  },
  {
    rozdil: 'Розділ 3. Квантова і ядерна фізика',
    paragraphs: [
      { title: '', topics: [
        { title: '§ 35. Гіпотеза квантів Планка. Фотон', numbers: [{ file: 'kz-35', label: 'Пит.' }, '27.1', '27.2', '27.3', '27.4', '27.5', '27.6', '27.7'] },
        { title: '§ 36. Фотоефект', numbers: [{ file: 'kz-36', label: 'Пит.' }, { file: 'np-36', label: 'Проєкт' }, '28.1', '28.2', '28.3', '28.4', '28.5'] },
        { title: '§ 37. Квантові властивості атома', numbers: [{ file: 'kz-37', label: 'Пит.' }, '29.1', '29.2', '29.3', '29.4', '29.5', '29.6', '29.7'] },
        { title: '§ 38. Спектри. Спектральний аналіз', numbers: [{ file: 'kz-38', label: 'Пит.' }] },
        { title: '§ 39. Атомне ядро', numbers: [{ file: 'kz-39', label: 'Пит.' }, '30.1', '30.2', '30.3', '30.4'] },
        { title: '§ 40. Радіоактивність. Закон радіоактивного розпаду', numbers: [{ file: 'kz-40', label: 'Пит.' }, '31.1', '31.2', '31.3', '31.4', '31.5'] },
        { title: '§ 41. Ядерні реакції', numbers: [{ file: 'kz-41', label: 'Пит.' }, '32.1', '32.2', '32.3'] },
        { title: '§ 42. Елементарні частинки', numbers: [{ file: 'kz-42', label: 'Пит.' }, { file: 'np-42', label: 'Проєкт' }] },
        { title: 'Перевірте себе (§ 35–42)', numbers: [{ file: 'sp7-1', label: '№ 1' }, { file: 'sp7-2', label: '№ 2' }, { file: 'sp7-3', label: '№ 3' }, { file: 'sp7-4', label: '№ 4' }, { file: 'sp7-5', label: '№ 5' }, { file: 'sp7-6', label: '№ 6' }, { file: 'sp7-7', label: '№ 7' }, { file: 'sp7-8', label: '№ 8' }] },
        { title: 'Практикум', numbers: [{ file: 'er-6', label: '№ 6' }] },
      ] },
    ],
  },
  {
    rozdil: 'Розділ 4. Астрономія',
    paragraphs: [
      { title: '', topics: [
        { title: '§ 43. Небесна сфера', numbers: [{ file: 'kz-43', label: 'Пит.' }, '33.1', '33.2', '33.3', '33.4', '33.5'] },
        { title: '§ 44. Видимі рухи світил на небесній сфері', numbers: [{ file: 'kz-44', label: 'Пит.' }, '34.1', '34.2', '34.3', '34.4', '34.5'] },
        { title: '§ 45. Методи та засоби фізичних й астрономічних досліджень', numbers: [{ file: 'kz-45', label: 'Пит.' }] },
        { title: '§ 46. Сонячна система', numbers: [{ file: 'kz-46', label: 'Пит.' }] },
        { title: '§ 47. Видимі рухи планет. Закони Кеплера', numbers: [{ file: 'kz-47', label: 'Пит.' }, '35.1', '35.2', '35.3', '35.4', '35.5'] },
        { title: '§ 48. Планети та їхні супутники', numbers: [{ file: 'kz-48', label: 'Пит.' }] },
        { title: '§ 49. Малі тіла Сонячної системи', numbers: [{ file: 'kz-49', label: 'Пит.' }] },
        { title: '§ 50. Найближча зоря — Сонце', numbers: [{ file: 'kz-50', label: 'Пит.' }, { file: 'ez-50', label: 'Експ.' }, '36.1', '36.2', '36.3', '36.4', '36.5'] },
        { title: '§ 51. Зорі. Еволюція зір', numbers: [{ file: 'kz-51', label: 'Пит.' }] },
        { title: '§ 52. Галактики', numbers: [{ file: 'kz-52', label: 'Пит.' }] },
        { title: '§ 53. Елементи сучасної космології', numbers: [{ file: 'kz-53', label: 'Пит.' }] },
        { title: '§ 54. Дослідження космосу', numbers: [{ file: 'kz-54', label: 'Пит.' }, { file: 'np-54', label: 'Проєкт' }] },
        { title: 'Перевірте себе (§ 43–54)', numbers: [{ file: 'sp8-1', label: '№ 1' }, { file: 'sp8-2', label: '№ 2' }, { file: 'sp8-3', label: '№ 3' }, { file: 'sp8-4', label: '№ 4' }, { file: 'sp8-5', label: '№ 5' }, { file: 'sp8-6', label: '№ 6' }, { file: 'sp8-7', label: '№ 7' }, { file: 'sp8-8', label: '№ 8' }] },
        { title: 'Практикум', numbers: [{ file: 'er-7', label: '№ 7' }] },
      ] },
    ],
  },
];

export const exercisesCount = 338;
