---
id: 10
date: 2026-12-04
tool: Claude (claude.ai, agent workspace)
model: Claude Opus 5.5
stage: review
---
## Prompt summary
Agentic code review of src/ against requirements, security, accessibility and maintainability, with the repository map, requirement IDs and constraints given as context; every important finding to be verified before fixing; decisions recorded in docs/05_ai_review.md.

## Exact prompt
```
Сделай агентное code review моего сайта в папке src/ (index.html, assets/css/style.css, assets/js/app.js, player.js, snow.js, i18n.js, 404.html, .htaccess). Проверь по четырём направлениям: 1) соответствие требованиям из docs/requirements.csv (FR-01–FR-19, NFR-01–NFR-08, AC-01–AC-18); 2) безопасность (XSS, HTTPS, валидация формы, секреты, заголовки); 3) доступность (alt, клавиатура, фокус, aria, контраст, reduced motion); 4) поддерживаемость кода. Ограничения: статический хостинг InfinityFree без сборки, без фреймворков, все тексты только в i18n.js, метки data-testid и data-section не трогать. Дай список находок с приоритетом и предложением исправления. Каждую важную находку проверь, прежде чем исправлять, и запиши решения в docs/05_ai_review.md: минимум 3 accepted, 1 corrected, 1 rejected.
```

## Complete response
(Before answering, the assistant: installed axe-core 4 and audited three page states (0 violations); read all files and grepped for innerHTML/eval/secrets; implemented R-01..R-04; verified on a local HTTP server that an injected inline script is blocked by the CSP, the site still works, aria labels are translated, the 404 page loads its CSS file and Escape returns focus; noticed that the CSP also blocked injecting axe (proof the policy is active) and re-ran axe with bypass_csp; re-ran the 21 automated checks; committed fbc0866; wrote docs/05_ai_review.md and tests T-38..T-40. Then it answered:)

Ревью готово, все решения записаны в `docs/05_ai_review.md`. Архив ниже.

## Как проверяла
- Прочитала весь код в `src/` по четырём направлениям.
- Прогнала **axe-core** (профессиональный инструмент проверки доступности по WCAG 2.1 AA) на трёх вариантах: компьютер EN, телефон KK, ночной режим RU. **0 нарушений**.
- Каждую важную находку проверила в браузере **до и после** исправления, на локальном HTTP-сервере.

## Находки и решения

| ID | Находка | Решение | Почему |
|---|---|---|---|
| R-01 | Подписи для скринридера «Main» и «Turntable» не переводились, а у блока проигрывателя не было роли | ✅ accepted | На казахском скринридер читал английский текст. Перевела на 3 языка и добавила `role="group"` |
| R-02 | Мёртвый код `playMood()`: остался после того, как пластинки перестали менять музыку | ✅ accepted | Вызовов больше нет, удалила |
| R-03 | После Escape в мобильном меню фокус терялся на скрытой ссылке | ✅ accepted | Теперь фокус возвращается на кнопку меню |
| R-04 | Нет Content-Security-Policy (защита от XSS) | ✏️ **corrected** | Если просто добавить заголовок, сломалась бы страница 404 со встроенными стилями, а заголовок нельзя проверить локально. Поэтому вынесла стили 404 в отдельный файл и добавила CSP и мета-тегом, и заголовком. Проверка: подброшенный скрипт **заблокирован**, сайт работает |
| R-05 | Сделать пластинки на полке доступными с клавиатуры | ❌ rejected | Это чистое украшение, текст и так читается. 5 лишних остановок Tab без пользы только мешали бы |
| R-06 | Добавить HSTS (браузер всегда только по HTTPS) | ❌ rejected | На бесплатном InfinityFree сертификат продлевается вручную раз в 90 дней. Если забыть продлить, HSTS полностью закроет сайт для всех, а редирект на HTTPS у нас уже есть |
| R-07 | Форма связи скрыта, потому что нет почты | ⏸ deferred | Нужно твоё решение |

Итого: **3 accepted, 1 corrected, 2 rejected**. Требование (3/1/1) выполнено с запасом.

Без замечаний прошли:
- нигде нет `innerHTML` и `eval`;
- в репозитории нет паролей и токенов;
- все `localStorage` защищены от ошибок;
- нет ссылок по `http://`.

Добавила тесты T-38 (CSP), T-39 (axe) и T-40 (фокус), а все 21 старый автотест по-прежнему проходят. Скрипты проверки лежат в `docs/evidence/`.

**Для защиты:** R-04 и R-06 — отличные примеры, что ИИ-предложение нельзя принимать вслепую. В первом случае слепое принятие сломало бы страницу, во втором могло бы заблокировать сайт.

---

**По хостингу:** когда в File Manager появится `htdocs`, загрузи `Архив.zip` через **Upload & Unzip**. Возьми его из **этого нового архива**: в нём новый файл `assets/css/404.css` и обновлённые файлы. Про почту для формы (R-07) напиши, когда решишь.

## Output used
- All accepted and corrected changes (commit fbc0866) and the review table.

## Problems found
- The plain suggestion "add a CSP header" would have broken the 404 page (inline styles) and could not be tested locally, so it was corrected (R-04).
- HSTS was rejected because of manual 90-day certificate renewal on the free plan (R-06).

## Changes made
- R-04 implemented in a corrected form; R-05 and R-06 rejected with reasons.

## Verification sources
- docs/evidence/axe-2026-12-04.json, axe-check.py; local HTTP verification (tests T-38, T-40); automated checks auto-results-2026-12-04c.json
