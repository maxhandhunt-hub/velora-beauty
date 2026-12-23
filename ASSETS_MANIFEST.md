# VELORA · реестр материалов

## Изображения
Встроенный imagegen создал исходники в sources. Полный набор запросов в [prompts.json](sources/prompts.json). Нарезка и экспорт в site/media через sources/images.py. Файлы иллюстрируют вымышленную студию. Лица, интерьеры и работы нельзя подписывать как реальные достижения студии.

| ID | Исходник | Файлы в site/media | Применение |
|---|---|---|---|
| P01 | cover.png | portrait.webp, mobile.webp, share.jpg | Обложка, вертикальная версия и социальное превью |
| V01 | rooms.png | V01-hall.webp | Общий план зала |
| V02–V06 | beauty.png | V02-hair.webp, V03-skin.webp, V04-nails.webp, V05-brows.webp, V06-makeup.webp | Каталог и подборка образов |
| V07 | rooms.png | V07-desk.webp, V07-hair.webp, V07-skin.webp, V07-nails.webp, V07-lounge.webp | Стойка, кресло, кабинет, маникюр и гостиная |
| V08 | beauty.png | V08-gift.webp | Подарочная карта |
| T1–T5 | team.png | T1.webp…T5.webp | Профили команды |

## V09 · объекты
Авторские процедурные сцены в site/objects.js. V09-1 дозатор и гребень, V09-2 флакон и пипетка, V09-3 три лака, V09-4 тушь и щёточка, V09-5 кисти. Модели создаются во время работы страницы. Отдельные файлы GLB не нужны. Отражения и капля стилизованы, физической симуляции жидкости нет.

## V10 · фильм
В составе сайта используется цветокорректированный монтаж из шести реальных съёмок. У каждого выбранного ролика на странице указан [Mixkit Stock Video Free License](https://mixkit.co/license/#videoFree). Ссылки на карточки и локальные копии страниц sources/ID.html служат для повторной проверки. Исходники sources/ID.mp4 оставлены для локального монтажа, не публикуйте каталог sources и не распространяйте исходные клипы как стоковые материалы.

- [40540 · Гримёрное место и зеркало](https://mixkit.co/free-stock-video/makeup-artist-working-in-her-beauty-salon-40540/)
- [40592 · Работа с волосами](https://mixkit.co/free-stock-video/bride-getting-her-makeup-and-hair-done-40592/)
- [52162 · Уход за лицом](https://mixkit.co/free-stock-video/a-skilled-masseuse-gives-a-face-massage-to-a-young-52162/)
- [51651 · Деталь маникюра](https://mixkit.co/free-stock-video/a-delicate-womans-hand-with-red-polish-nails-receives-a-51651/)
- [384 · Ресницы](https://mixkit.co/free-stock-video/applying-mascara-closeup-384/)
- [368 · Кисть и макияж](https://mixkit.co/free-stock-video/applying-makeup-368/)

Сценарий сборки sources/film.py использует FFmpeg. V10.mp4 — H.264 1280×720, V10-mobile.mp4 и V10-mobile.webm — H.264 и VP9 486×648. Все файлы 24 кадра/с, 30,5 с. Оптические переходы по полсекунды. На сайте обложка P01 открывает цикл отдельно от шести видеосцен. Интерьер V01 и V07 показан в обзоре, он не снимался для фильма.

## A01 · музыка
Оригинальная инструментальная петля 40 с, генератор sources/sound.js, мастер sources/A01.f32 (float32 LE, два канала, 44100 Гц), файл A01.mp3. Без семплов и чужих композиций. Фильм без встроенного звука. Музыка независима от смены сцен.

## Шрифты и код
Manrope и Cormorant Garamond из Fontsource под SIL Open Font License. Three.js под MIT. Копии лицензий в dist/lib/*.txt. Знак site/mark.svg создан для проекта. Название рабочее, проверка товарного знака не проводилась.

## V4 · новые живые видеоматериалы (23.12.2026)
Стоковые иллюстрации процедур, не реальные клиенты и не съемка вымышленного интерьера VELORA. Все новые ролики без встроенной аудиодорожки; фоновый трек V3 продолжает работать независимо.
**Фильм «Один визит. Ваше преображение» — 29,958 с**, пять кадров согласованной серии, исходники Mixkit с [Stock Video Free License](https://mixkit.co/license/#videoFree):
- [40545](https://mixkit.co/free-stock-video/putting-makeup-on-a-bride-in-front-of-a-mirror-40545/) 2,5–8,5 с
- [40539](https://mixkit.co/free-stock-video/makeup-artist-applying-mascara-over-a-young-womans-eyebrows-40539/) 1–6,5 с
- [40543](https://mixkit.co/free-stock-video/face-of-a-bride-being-made-up-40543/) 3,1–9,1 с
- [40541](https://mixkit.co/free-stock-video/makeup-artist-applying-highlighter-40541/) 1,5–7 с
- [40554](https://mixkit.co/free-stock-video/woman-preparing-for-her-wedding-in-front-of-the-mirror-40554/) 5–12 с

**Пять ритуалов**, уникальные MP4, 960×540, H.264, 24 fps:
- Волосы — [ArtHouse Studio, Pexels 7575520](https://www.pexels.com/video/woman-having-her-hair-blow-dried-7575520/), 12 с.
- Лицо — [Mixkit 52148](https://mixkit.co/free-stock-video/a-young-beautiful-woman-laying-on-the-spa-bed-receives-52148/), 9,958 с.
- Ногти — [Max Costa, Pexels 16117268](https://www.pexels.com/video/manicure-taking-care-of-a-woman-s-nails-16117268/), 8,417 с.
- Брови и ресницы — [Mixkit 52052](https://mixkit.co/free-stock-video/a-skilled-makeup-artist-add-final-touches-to-the-eyelashes-52052/), 8 с.
- Макияж — [Mixkit 40588](https://mixkit.co/free-stock-video/making-up-the-mouth-of-a-bride-40588/), 9,5 с.
Pexels License: https://www.pexels.com/legal-pages/license/ . Монтаж — цветокоррекция и адаптация к формату веб-страницы; источник не повторяет шесть исходных сцен Hero. Иные скачанные исходники остались локальными, не входят в сайт.
Музыка V3 — Gary Moore, Driftin, пользовательский файл; 02:40–03:53. Публичное размещение требует соответствующих прав.
Публичная публикация Gary Moore — Driftin согласована владельцем проекта 23.12.2026.
