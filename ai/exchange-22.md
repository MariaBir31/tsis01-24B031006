---
id: 22
date: 2026-12-05
tool: Claude (claude.ai, agent workspace)
model: Claude Opus 5.5
stage: debugging
---
## Prompt summary
After testers on iPhone and Android said book titles slipped on the spines (fixed as D-16), Mariya asked that titles and authors never cross the gold bands on the book spines.

## Exact prompt
```
сделай так чтобы названия и авторы не выходили за полосочку на книгах, сможешь?
```

## Complete response
(Before answering, the assistant: moved the gold bands to a fixed 12-15 px from each spine end, set 20 px text padding with overflow hidden, made the spines taller, extended the measuring script so it loads the real Cormorant Garamond font and checks every title and author against the inner edge of the bands in kk/ru/en at 360-1440 px, also with fallback fonts; 0 overflow cases; ran the 21 automated checks; committed; sent index.html, style.css, app.js and two screenshots.)

Да, сделала: теперь названия и авторы на всех корешках стоят между золотыми полосками и никуда не заходят.

**Что поменяла:**
- Раньше полоски стояли на определённом проценте высоты книги, а отступ у текста был фиксированный. На низких книгах длинные названия заезжали на полоски. Теперь полоски всегда на одном расстоянии от края, а текст начинается чуть дальше них.
- Книги сделала немного выше, чтобы длинным названиям вроде «Вино из одуванчиков» и «Преступление и наказание» хватало места.

**Как проверила:** скрипт с настоящим шрифтом сайта (Cormorant Garamond) прошёл все 9 книг на трёх языках при ширине экрана от 360 до 1440 px: ни один текст не заходит на полоски. Я проверила ещё и запасной шрифт, на случай если Google Fonts не загрузятся на чьём-то телефоне. Там тоже всё внутри. Остальные 21 автопроверка проходят, изменения в коммите. Как полка выглядит теперь на телефоне и на компьютере, видно на двух картинках.

**Загрузи 3 файла:**
- `index.html` → в **htdocs**
- `style.css` → в **htdocs → assets → css**
- `app.js` → в **htdocs → assets → js**

Потом проверь в Safari на телефоне.

## Output used
- All of it (CSS bands and padding, spine heights in app.js, version numbers in index.html, the check script).

## Problems found
- The first measuring script ran with system fonts only, because Google Fonts are not reachable from the sandbox; the real font had to be loaded locally (npm package @fontsource/cormorant-garamond) to trust the result.

## Changes made
- Mariya checked the result on her phone and approved it ("все кайф").

## Verification sources
- `docs/evidence/books-overflow-check.py` (T-55), screenshots `d16-books-two-shelves-after.png`, `d17-books-desktop-bands.png`.
