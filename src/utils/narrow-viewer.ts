// Папки картинок «мобільного виду»: рендери з крупним шрифтом, зроблені під екран телефона.
// На ПК такі картинки розтягувались на всю ширину переглядача (~760 px) і рішення не влазило
// на екран. Для цих папок ExerciseGallery звужує переглядач на ширині від 768 px
// (на телефоні нічого не міняється, зум лишається).
//
// Книги «ПК-виду» (дрібний шрифт: Авраменко, Заболотний, Карпюк, Мерзляк алгебра 8–10 тощо)
// і старі скани сюди НЕ додавати — їх звуження зробить нечитабельними.
// Збіг — точний за `base` галереї: у книг із двома виданнями видання 2021 лежить в іншій папці.
// Розмітка 06.12.2026 — за контактним аркушем усіх книг із відрендереними картинками.
export const NARROW_VIEWER_BASES = new Set<string>([
  '/images/2-klas/gdz-matematyka-lystopad',
  '/images/2-klas/gdz-matematyka-lystopad/2025',
  '/images/2-klas/gdz-ukr-mova-ponomareva/2025',
  // Пономарьова 2 видання 2019 (корінь папки) НЕ вносити: скріншоти тексту 380–500 px, показуються в натуральну величину.
  '/images/2-klas/gdz-matematyka-zaika/2025',
  '/images/2-klas/gdz-matematyka-skvortsova/2025',
  '/images/3-klas/gdz-matematyka-zaika-ch1/2025',
  '/images/3-klas/gdz-matematyka-zaika-ch2/2025',
  '/images/3-klas/gdz-matematyka-skvortsova-ch1/2025',
  '/images/3-klas/gdz-matematyka-skvortsova-ch2/2025',
  '/images/3-klas/gdz-matematyka-lystopad-ch1',
  '/images/3-klas/gdz-matematyka-lystopad-ch2',
  '/images/3-klas/gdz-matematyka-lystopad-ch1/2025',
  '/images/3-klas/gdz-matematyka-lystopad-ch2/2025',
  '/images/4-klas/gdz-matematyka-lystopad-ch1',
  '/images/4-klas/gdz-matematyka-lystopad-ch2/2026',
  '/images/4-klas/gdz-ukr-mova-ponomareva/2026',
  '/images/3-klas/gdz-ukr-mova-ponomareva/2025',
  // Пономарьова 3 видання 2020 (корінь папки) НЕ вносити: скріншоти тексту ~400 px, показуються в натуральну величину.
  '/images/4-klas/gdz-matematyka-skvortsova-ch1/2026',
  '/images/4-klas/gdz-matematyka-zaika-ch1/2026',
  '/images/4-klas/gdz-matematyka-zaika-ch2/2026',
  '/images/4-klas/gdz-matematyka-skvortsova-ch2/2026',
  // Скворцова 2021 — теж набраний текст крупним шрифтом (ширина 375–500 px), не скан.
  '/images/4-klas/gdz-matematyka-skvortsova-ch1',
  '/images/4-klas/gdz-matematyka-skvortsova-ch2/2021',
  '/images/4-klas/gdz-matematyka-logachevska-ch1/2026',
  '/images/4-klas/gdz-matematyka-logachevska-ch2/2026',
  // Логачевська 2021 — так само набраний текст (500 px), не скан.
  '/images/4-klas/gdz-matematyka-logachevska-ch1',
  '/images/4-klas/gdz-matematyka-logachevska-ch2',
  '/images/4-klas/gdz-ukr-mova-bolshakova-ch1/2026',
  '/images/4-klas/gdz-ukr-mova-bolshakova-ch2/2026',
  '/images/4-klas/gdz-ukr-mova-kravtsova/2026',
  // Большакова 2021 (корінь папки) НЕ вносити: набраний текст ~16 px у натуральну величину, до 880 px
  // завширшки — переглядач картинки не розтягує, звуження лише зменшило б шрифт.
  // Кравцова 2021 (корінь папки) теж НЕ вносити: дрібні скріншоти тексту 290–730 px, показуються в натуральну величину.
  '/images/5-klas/gdz-matematyka-ister',
  '/images/5-klas/gdz-matematyka-merzlyak',
  '/images/5-klas/gdz-matematyka-tarasenkova',
  '/images/5-klas/gdz-ukr-mova-onatiy',
  '/images/5-klas/gdz-ukr-mova-glazova/2022',
  '/images/6-klas/gdz-matematyka-bevz-ch1',
  '/images/6-klas/gdz-matematyka-bevz-ch2',
  '/images/6-klas/gdz-matematyka-ister',
  '/images/6-klas/gdz-matematyka-merzlyak',
  '/images/6-klas/gdz-matematyka-tarasenkova',
  '/images/7-klas/gdz-algebra-ister',
  '/images/7-klas/gdz-algebra-merzlyak',
  '/images/7-klas/gdz-geometry-ister',
  '/images/7-klas/gdz-geometry-merzlyak',
  '/images/8-klas/gdz-algebra-ister',
  '/images/8-klas/gdz-geometry-ister',
  '/images/8-klas/gdz-ukr-mova-zabolotnyi/2025',
  '/images/9-klas/gdz-algebra-ister',
  '/images/9-klas/gdz-algebra-tarasenkova',
  '/images/9-klas/gdz-geometry-ister',
  '/images/9-klas/gdz-geometry-merzlyak',
  '/images/10-klas/gdz-matematyka-merzlyak',
  '/images/11-klas/gdz-fizyka-baryahtar',
  // 25.12.2026: книги «кнопка = вправа» (gen_po_vpravah.py) і нові фізика 7–11, математика 11 (gen_fizyka_nove.py)
  '/images/2-klas/gdz-matematyka-zaika/2025-vpr',
  '/images/2-klas/gdz-matematyka-skvortsova/2025-vpr',
  '/images/2-klas/gdz-ukr-mova-ponomareva/2025-vpr',
  '/images/3-klas/gdz-matematyka-skvortsova-ch1/2025-vpr',
  '/images/3-klas/gdz-matematyka-skvortsova-ch2/2025-vpr',
  '/images/3-klas/gdz-ukr-mova-ponomareva/2025-vpr',
  '/images/4-klas/gdz-ukr-mova-bolshakova-ch1/2026-vpr',
  '/images/4-klas/gdz-ukr-mova-bolshakova-ch2/2026-vpr',
  '/images/4-klas/gdz-ukr-mova-ponomareva/2026-vpr',
  '/images/4-klas/gdz-ukr-mova-ponomareva-ch2/2026-vpr',
  '/images/7-klas/gdz-fizyka-baryahtar',
  '/images/7-klas/gdz-fizyka-zasekina',
  '/images/8-klas/gdz-fizyka-baryahtar',
  '/images/8-klas/gdz-fizyka-zasekina',
  '/images/9-klas/gdz-fizyka-baryahtar/2026',
  '/images/9-klas/gdz-fizyka-zasekina',
  '/images/10-klas/gdz-fizyka-baryahtar',
  '/images/10-klas/gdz-fizyka-zasekina',
  '/images/11-klas/gdz-fizyka-zasekina',
  '/images/11-klas/gdz-matematyka-ister',
  // 27.12.2026: хімія 7–11 (gen_himiya.py)
  '/images/7-klas/gdz-himiya-grygorovych',
  '/images/7-klas/gdz-himiya-yaroshenko',
  '/images/8-klas/gdz-himiya-yaroshenko',
  '/images/9-klas/gdz-himiya-grygorovych',
  '/images/9-klas/gdz-himiya-yaroshenko',
  '/images/10-klas/gdz-himiya-grygorovych',
  '/images/10-klas/gdz-himiya-yaroshenko',
  '/images/10-klas/gdz-himiya-savchyn',
  '/images/11-klas/gdz-himiya-grygorovych',
  '/images/11-klas/gdz-himiya-yaroshenko',
  '/images/11-klas/gdz-himiya-savchyn',
]);
