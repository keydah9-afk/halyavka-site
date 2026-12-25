// Фізика 7 клас Засєкіна 2024. Картинки: /images/7-klas/gdz-fizyka-zasekina/. Звірено: 0 missing / 0 extra / 0 dup vs 354 файлів.
// Згенеровано scripts/gdz/gen_fizyka_nove.py — руками не правити.

export const meta = {
  author: 'Тетяна Засєкіна, Максим Гвоздецький',
  publisher: 'Видавничий дім «Освіта»',
  city: 'Київ',
  year: 2024,
  program: 'НУШ',
  grif: 'Рекомендовано Міністерством освіти і науки України (наказ МОН від 05.02.2024 № 124)',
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
    rozdil: 'Фізика — наука про природу',
    paragraphs: [
      { title: '', topics: [
        { title: '§ 1. Фізика — наука про природу', numbers: [{ file: 'dos-1', label: 'Досліджуй' }, { file: 'kz-1', label: 'Думай' }, '1.1', '1.2', '1.3', '1.4', '1.5'] },
        { title: '§ 2. Наукове дослідження та інженерна діяльність', numbers: [{ file: 'dos-2', label: 'Досліджуй' }, { file: 'kz-2', label: 'Думай' }, '2.1', '2.2', '2.3', '2.4', { file: 'lr-1', label: 'Лаб. № 1' }] },
      ] },
    ],
  },
  {
    rozdil: 'Розділ 1. Механічний рух',
    paragraphs: [
      { title: '', topics: [
        { title: '§ 3. Дізнаємося про механічний рух', numbers: [{ file: 'dos-3', label: 'Досліджуй' }, { file: 'kz-3', label: 'Думай' }, '3.1', '3.2', '3.3', '3.4'] },
        { title: '§ 4. Обчислюємо величини, якими характеризують рух', numbers: [{ file: 'dos-4', label: 'Досліджуй' }, { file: 'kz-4', label: 'Думай' }, '4.1', '4.2', '4.3', '4.4', '4.5', '4.6', '4.7', '4.8', '4.9', '4.10', '4.11', '4.12', '4.13', '4.14', '4.15', '4.16', { file: 'ez-4-1', label: 'Дослід 1' }, { file: 'ez-4-2', label: 'Дослід 2' }, { file: 'ez-4-3', label: 'Дослід 3' }] },
        { title: '§ 5. Будуємо графіки прямолінійного рівномірного руху', numbers: [{ file: 'dos-5', label: 'Досліджуй' }, { file: 'kz-5', label: 'Думай' }, '5.1', '5.2', '5.3', '5.4', '5.5', '5.6', '5.7', '5.8', { file: 'ez-5-1', label: 'Дослід 1' }, { file: 'ez-5-2', label: 'Дослід 2' }] },
        { title: '§ 6. Дізнаємося про нерівномірний рух', numbers: [{ file: 'dos-6', label: 'Досліджуй' }, { file: 'kz-6', label: 'Думай' }, '6.1', '6.2', '6.3', '6.4', '6.5', '6.6', '6.7', { file: 'ez-6-1', label: 'Дослід 1' }, { file: 'ez-6-2', label: 'Дослід 2' }, { file: 'ez-6-3', label: 'Дослід 3' }] },
        { title: '§ 7. Дізнаємося про рух по колу', numbers: [{ file: 'dos-7', label: 'Досліджуй' }, { file: 'kz-7', label: 'Думай' }, '7.1', '7.2', '7.3', '7.4', '7.5', '7.6', '7.7', '7.8', '7.9', '7.10', '7.11', '7.12', { file: 'ez-7-1', label: 'Дослід 1' }, { file: 'ez-7-2', label: 'Дослід 2' }, { file: 'ez-7-3', label: 'Дослід 3' }, { file: 'ez-7-4', label: 'Дослід 4' }, { file: 'lr-2', label: 'Лаб. № 2' }] },
        { title: 'Перевір себе. Розділ 1. Механічний рух', numbers: [{ file: 'sp1-1', label: '№ 1' }, { file: 'sp1-2', label: '№ 2' }, { file: 'sp1-3', label: '№ 3' }, { file: 'sp1-4', label: '№ 4' }, { file: 'sp1-5', label: '№ 5' }, { file: 'sp1-6', label: '№ 6' }, { file: 'sp1-7', label: '№ 7' }, { file: 'sp1-8', label: '№ 8' }, { file: 'sp1-9', label: '№ 9' }, { file: 'sp1-10', label: '№ 10' }, { file: 'sp1-11', label: '№ 11' }, { file: 'sp1-12', label: '№ 12' }] },
      ] },
    ],
  },
  {
    rozdil: 'Розділ 2. Взаємодія тіл. Сила',
    paragraphs: [
      { title: '', topics: [
        { title: '§ 8. Дізнаємося про інерцію', numbers: [{ file: 'dos-8', label: 'Досліджуй' }, { file: 'kz-8', label: 'Думай' }, '8.1', '8.2', '8.3', '8.4', '8.5', '8.6', { file: 'ez-8-1', label: 'Дослід 1' }, { file: 'ez-8-2', label: 'Дослід 2' }, { file: 'ez-8-3', label: 'Дослід 3' }, { file: 'ez-8-4', label: 'Дослід 4' }, { file: 'lr-3', label: 'Лаб. № 3' }] },
        { title: '§ 9. Визначаємо густину речовини', numbers: [{ file: 'dos-9', label: 'Досліджуй' }, { file: 'kz-9', label: 'Думай' }, '9.1', '9.2', '9.3', '9.4', '9.5', '9.6', '9.7', '9.8', '9.9', '9.10', '9.11', '9.12', { file: 'ez-9-1', label: 'Дослід 1' }, { file: 'ez-9-2', label: 'Дослід 2' }, { file: 'ez-9-3', label: 'Дослід 3' }, { file: 'ez-9-4', label: 'Дослід 4' }, { file: 'ez-9-5', label: 'Дослід 5' }, { file: 'ez-9-6', label: 'Дослід 6' }, { file: 'ez-9-7', label: 'Дослід 7' }, { file: 'lr-4', label: 'Лаб. № 4' }] },
        { title: '§ 10. Дізнаємося про силу', numbers: [{ file: 'dos-10', label: 'Досліджуй' }, { file: 'kz-10', label: 'Думай' }, '10.1', '10.2', '10.3', '10.4', '10.5'] },
        { title: '§ 11. Досліджуємо пружні властивості тіл', numbers: [{ file: 'dos-11', label: 'Досліджуй' }, { file: 'kz-11', label: 'Думай' }, '11.1', '11.2', '11.3', '11.4', '11.5', { file: 'ez-11-1', label: 'Дослід 1' }, { file: 'ez-11-2', label: 'Дослід 2' }, { file: 'lr-5', label: 'Лаб. № 5' }] },
        { title: '§ 12. Дізнаємося про силу тяжіння, вагу і невагомість', numbers: [{ file: 'dos-12', label: 'Досліджуй' }, { file: 'kz-12', label: 'Думай' }, '12.1', '12.2', '12.3', '12.4', '12.5', '12.6', '12.7', { file: 'ez-12-1', label: 'Дослід 1' }, { file: 'ez-12-2', label: 'Дослід 2' }, { file: 'ez-12-3', label: 'Дослід 3' }, { file: 'ez-12-4', label: 'Дослід 4' }] },
        { title: '§ 13. Досліджуємо рухи небесних тіл', numbers: [{ file: 'dos-13', label: 'Досліджуй' }, { file: 'kz-13', label: 'Думай' }, '13.1', '13.2', '13.3', '13.4', '13.5'] },
        { title: '§ 14. Досліджуємо тертя', numbers: [{ file: 'dos-14', label: 'Досліджуй' }, { file: 'kz-14', label: 'Думай' }, '14.1', '14.2', '14.3', '14.4', '14.5', '14.6', { file: 'ez-14-1', label: 'Дослід 1' }, { file: 'ez-14-2', label: 'Дослід 2' }, { file: 'ez-14-3', label: 'Дослід 3' }, { file: 'lr-6', label: 'Лаб. № 6' }] },
        { title: 'Перевір себе. Розділ 2. Взаємодія тіл. Сила', numbers: [{ file: 'sp2-1', label: '№ 1' }, { file: 'sp2-2', label: '№ 2' }, { file: 'sp2-3', label: '№ 3' }, { file: 'sp2-4', label: '№ 4' }, { file: 'sp2-5', label: '№ 5' }, { file: 'sp2-6', label: '№ 6' }, { file: 'sp2-7', label: '№ 7' }, { file: 'sp2-8', label: '№ 8' }, { file: 'sp2-9', label: '№ 9' }, { file: 'sp2-10', label: '№ 10' }, { file: 'sp2-11', label: '№ 11' }, { file: 'sp2-12', label: '№ 12' }] },
      ] },
    ],
  },
  {
    rozdil: 'Розділ 3. Тиск твердих тіл, рідин і газів',
    paragraphs: [
      { title: '', topics: [
        { title: '§ 15. Дізнаємося про тиск твердого тіла на поверхню', numbers: [{ file: 'dos-15', label: 'Досліджуй' }, { file: 'kz-15', label: 'Думай' }, '15.1', '15.2', { file: 'ez-15-1', label: 'Дослід 1' }, { file: 'ez-15-2', label: 'Дослід 2' }, { file: 'ez-15-3', label: 'Дослід 3' }, { file: 'ez-15-4', label: 'Дослід 4' }, { file: 'ez-15-5', label: 'Дослід 5' }, { file: 'ez-15-6', label: 'Дослід 6' }] },
        { title: '§ 16. Дізнаємося про тиск рідин і газів', numbers: [{ file: 'dos-16', label: 'Досліджуй' }, { file: 'kz-16', label: 'Думай' }, '16.1', '16.2', '16.3', '16.4', { file: 'ez-16-1', label: 'Дослід 1' }, { file: 'ez-16-2', label: 'Дослід 2' }, { file: 'ez-16-3', label: 'Дослід 3' }] },
        { title: '§ 17. Дізнаємося про гідростатичний тиск', numbers: [{ file: 'dos-17', label: 'Досліджуй' }, { file: 'kz-17', label: 'Думай' }, '17.1', '17.2', '17.3', '17.4', '17.5', '17.6', '17.7', '17.8', '17.9', '17.10', '17.11', '17.12', { file: 'ez-17-1', label: 'Дослід 1' }] },
        { title: '§ 18. Досліджуємо атмосферний тиск', numbers: [{ file: 'dos-18', label: 'Досліджуй' }, { file: 'kz-18', label: 'Думай' }, '18.1', '18.2', '18.3', '18.4', '18.5', '18.6', '18.7', '18.8', { file: 'ez-18-1', label: 'Дослід 1' }] },
        { title: '§ 19. Досліджуємо сполучені посудини', numbers: [{ file: 'dos-19', label: 'Досліджуй' }, { file: 'kz-19', label: 'Думай' }, '19.1', '19.2', '19.3', '19.4', '19.5', { file: 'ez-19-1', label: 'Дослід 1' }, { file: 'ez-19-2', label: 'Дослід 2' }, { file: 'ez-19-3', label: 'Дослід 3' }] },
        { title: '§ 20. Дізнаємося про виштовхувальну силу', numbers: [{ file: 'dos-20', label: 'Досліджуй' }, { file: 'kz-20', label: 'Думай' }, '20.1', '20.2', '20.3', '20.4', '20.5', '20.6', '20.7', '20.8', '20.9', { file: 'ez-20-1', label: 'Дослід 1' }, { file: 'ez-20-2', label: 'Дослід 2' }, { file: 'ez-20-3', label: 'Дослід 3' }] },
        { title: '§ 21. Дізнаємося про судноплавство і повітроплавання', numbers: [{ file: 'dos-21', label: 'Досліджуй' }, { file: 'kz-21', label: 'Думай' }, '21.1', '21.2', '21.3', '21.4', '21.5', '21.6', '21.7', '21.8', { file: 'ez-21-1', label: 'Дослід 1' }, { file: 'ez-21-2', label: 'Дослід 2' }, { file: 'ez-21-3', label: 'Дослід 3' }, { file: 'ez-21-4', label: 'Дослід 4' }, { file: 'ez-21-5', label: 'Дослід 5' }, { file: 'lr-7', label: 'Лаб. № 7' }] },
        { title: 'Перевір себе. Розділ 3. Тиск твердих тіл, рідин і газів', numbers: [{ file: 'sp3-1', label: '№ 1' }, { file: 'sp3-2', label: '№ 2' }, { file: 'sp3-3', label: '№ 3' }, { file: 'sp3-4', label: '№ 4' }, { file: 'sp3-5', label: '№ 5' }, { file: 'sp3-6', label: '№ 6' }, { file: 'sp3-7', label: '№ 7' }, { file: 'sp3-8', label: '№ 8' }, { file: 'sp3-9', label: '№ 9' }] },
      ] },
    ],
  },
  {
    rozdil: 'Розділ 4. Механічна робота й енергія',
    paragraphs: [
      { title: '', topics: [
        { title: '§ 22. Дізнаємося про механічну роботу й потужність', numbers: [{ file: 'dos-22', label: 'Досліджуй' }, { file: 'kz-22', label: 'Думай' }, '22.1', '22.2', '22.3', '22.4', '22.5', '22.6', '22.7', '22.8', '22.9', '22.10', { file: 'ez-22-1', label: 'Дослід 1' }] },
        { title: '§ 23. Дізнаємося про механічну енергію', numbers: [{ file: 'dos-23', label: 'Досліджуй' }, { file: 'kz-23', label: 'Думай' }, '23.1', '23.2', '23.3', '23.4', '23.5', '23.6', '23.7', '23.8', '23.9', '23.10', { file: 'ez-23-1', label: 'Дослід 1' }, { file: 'ez-23-2', label: 'Дослід 2' }] },
        { title: '§ 24. Досліджуємо перетворення механічної енергії', numbers: [{ file: 'dos-24', label: 'Досліджуй' }, { file: 'kz-24', label: 'Думай' }, '24.1', '24.2', '24.3', '24.4', '24.5', { file: 'ez-24-1', label: 'Дослід 1' }, { file: 'ez-24-2', label: 'Дослід 2' }] },
        { title: '§ 25. Досліджуємо прості механізми', numbers: [{ file: 'dos-25', label: 'Досліджуй' }, { file: 'kz-25', label: 'Думай' }, '25.1', '25.2', '25.3', '25.4', '25.5', '25.6', { file: 'ez-25-1', label: 'Дослід 1' }, { file: 'ez-25-2', label: 'Дослід 2' }, { file: 'ez-25-3', label: 'Дослід 3' }, { file: 'lr-8', label: 'Лаб. № 8' }] },
        { title: '§ 26. Дізнаємося про коефіцієнт корисної дії', numbers: [{ file: 'dos-26', label: 'Досліджуй' }, { file: 'kz-26', label: 'Думай' }, '26.1', '26.2', '26.3', '26.4', '26.5', '26.6', { file: 'ez-26-1', label: 'Дослід 1' }, { file: 'lr-9', label: 'Лаб. № 9' }] },
        { title: 'Перевір себе. Розділ 4. Механічна робота й енергія', numbers: [{ file: 'sp4-1', label: '№ 1' }, { file: 'sp4-2', label: '№ 2' }, { file: 'sp4-3', label: '№ 3' }, { file: 'sp4-4', label: '№ 4' }, { file: 'sp4-5', label: '№ 5' }, { file: 'sp4-6', label: '№ 6' }, { file: 'sp4-7', label: '№ 7' }, { file: 'sp4-8', label: '№ 8' }, { file: 'sp4-9', label: '№ 9' }, { file: 'sp4-10', label: '№ 10' }] },
      ] },
    ],
  },
];

export const exercisesCount = 354;
