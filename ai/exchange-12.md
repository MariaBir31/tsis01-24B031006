---
id: 12
date: 2026-12-04
tool: Claude (claude.ai, agent workspace)
model: Claude Opus 5.5
stage: testing
---
## Prompt summary
Asked to add an Instagram link, to check the updated TSIS conditions (new PDF from the teacher) and how to test the site on a phone and an iPad.

## Exact prompt
```
[attached: Lesson_14_-_Software_Engineering_-_TSIS_2.pdf]
также давай добавим ссылку на мой Инстаграмм. а еще препод написал что обновил там какие-то условия.  и еще как мне проверить мой сайт на телефоне и айпаде чтобы ничего не слегло
```

## Complete response
(Before answering, the assistant: diffed the text of the new and old PDF (identical) and compared all 54 pages as images (identical); tried to install WebKit for Safari testing (blocked by the sandbox network); emulated iPhone SE, iPhone 13, iPad portrait/landscape, iPad Pro 11 landscape and desktop in Chromium in KK/RU/EN; found that at 1080 px the navigation wrapped and the RU page became 1089 px wide; moved the navigation breakpoint to 1180 px and re-checked all devices; added a hidden Instagram button that appears when SITE_CONFIG.instagram is set; ran the 21 automated checks; logged D-11 and T-43; committed. Then it answered:)

## 📄 Обновлённые условия
Файл, который ты прислала, **полностью совпадает** с версией от 1 декабря. Я сравнила весь текст и все 54 страницы попиксельно, отличий ноль, другое только имя файла. Значит, обновилось что-то другое. Перешли мне сообщение преподавателя или новый **Submission Guide**, если он есть, и я сверю всё по нему.

## 📸 Instagram
Место уже готово: в «Контактах» рядом с GitHub появится кнопка **Instagram**, как только ты пришлёшь **ссылку на профиль** (вида `https://www.instagram.com/твой_ник`). Перед этим проверь, что в профиле нет ничего, что не хочется показывать преподавателю. Сайт публичный и привязан к КБТУ.

## 📱 Проверка на телефоне и iPad
Я сама прогнала сайт на размерах iPhone SE, iPhone 13, iPad вертикально и горизонтально, iPad Pro и ноутбука на всех трёх языках. **Нашла баг:** на iPad в горизонтальном положении меню на казахском и русском не помещалось в строку, а на русском страница становилась шире экрана и съезжала вбок. Исправила: на экранах до 1180px меню сворачивается в кнопку ☰. Теперь на всех размерах ровно.

Движок Safari у себя я запустить не могу, поэтому проверка на настоящих устройствах за тобой:

**Сейчас, на Mac (быстро):** Safari → Настройки → Дополнения → включи «Показывать функции для веб-разработчиков». Потом открой сайт и нажми **⌥⌘R** (Разработка → Адаптивный дизайн). Сверху появятся кнопки iPhone и iPad: пощёлкай их.

**На настоящем телефоне и iPad (лучше всего):**
- Когда сайт будет на хостинге, просто открой **https://masha-records.free.nf**.
- Если хочется раньше: на Mac в Терминале выполни `cd ~/Desktop/tsis01-24B031006/src && python3 -m http.server 8000`. IP Mac посмотри в Настройки → Wi-Fi → Подробнее. На телефоне в той же сети открой `http://ЭТОТ_IP:8000`.

**Что проверить на каждом устройстве** (делай скриншоты, это доказательства для тестов):
1. Нет сдвига вбок: страница не ездит влево-вправо.
2. ☰ открывает меню, пункты ведут к разделам.
3. KK / RU / EN переключаются, казахские буквы (ә, ғ, қ, ң, ө, ұ, ү, і) отображаются правильно.
4. ▶ играет музыку. На iPhone проверь и **с выключенным звуком** (переключатель сбоку): музыка должна играть.
5. Лампа, снег, блайнд-бокс, книги (тап по книге), рисунок открывается крупно.
6. iPad поверни горизонтально и вертикально.
7. Открой `/abc`: должна появиться страница 404.

Всё записала в документацию (баг D-11, тест T-43). В архиве ниже уже есть исправление для iPad. Для хостинга бери файлы **из этого архива**.

## Output used
- iPad navigation fix (D-11), Instagram slot, device testing checklist.

## Problems found
- D-11 found by device emulation: real layout bug on iPad landscape.
- Safari engine could not be installed, so real-device testing remains manual (my task).
- The "updated" PDF was identical to the old one.

## Changes made
- Instagram link added in exchange 13. Phone tests were done on the deployed site on 2026-12-04/05 (iPhone, Android, laptop): they found defects D-13 to D-17, all fixed (`docs/04_testing.md`, run 10). No iPad test on the deployed site.

## Verification sources
- PDF text diff and page-by-page image comparison; device emulation results in tests.csv (T-43)
