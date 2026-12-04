---
id: 13
date: 2026-12-04
tool: Claude (claude.ai, agent workspace)
model: Claude Opus 5.5
stage: implementation
---
## Prompt summary
Sent the teacher updated files (assignment screenshot, new template, new submission guide, lesson PDF) and my Instagram link to add to the site.

## Exact prompt
```
[attached: screenshot of the TSIS assignment in MS Teams, tsis01-template 1.zip, TSIS #01 Submission Guide 1.pdf, Lesson 14 TSIS 01.pdf]
https://www.instagram.com/millness_s/
```

## Complete response
(Before answering, the assistant: diffed the new submission guide against the old one (3 changes: form no longer takes submission.json, it must be committed before v1.0; new form field for the vibe-coding platform; exact group values) and the new template (README note about group values); confirmed the lesson PDF is byte-identical to the previous upload; set SITE_CONFIG.instagram, submission.json group "Tue, 13 - 16" and vibe_platform; checked the contact links in the browser; ran the 21 automated checks; updated privacy, README, requirements and tests (T-44); committed. Then it answered:)

Нашла, что поменялось. Сам PDF лекции тот же, а изменения в **Submission Guide** и шаблоне:

1. **`submission.json` к форме больше не прикладывают.** Его нужно закоммитить в корень репозитория **до** тега `v1.0`.
2. **В форме добавилось поле «vibe-coding platform name»**, туда пишем «Claude (claude.ai)».
3. **Группа должна быть строго в одном из форматов:** `Tue, 13 - 16`, `Tue, 16 - 19` или `Thu, 14 - 17`. Твоё «Tuesday 13-16» — это **`Tue, 13 - 16`**, так что вопрос с группой решён 🎉

Что сделала:
- **Instagram:** в «Контактах» рядом с GitHub теперь кнопка **Instagram**, ведёт на `millness_s` и открывается в новой вкладке. Записала в документацию о приватности, что ты добавила профиль сознательно.
- **`submission.json`:** группа `Tue, 13 - 16`, платформа `Claude (claude.ai)`. Осталось вписать адрес сайта: впишу, когда он заработает по HTTPS.
- Примечание из нового шаблона добавила в README, а тест ссылок записала как T-44. Все 21 автотест прошли.

**При сдаче формы** понадобятся: Student ID, имя, группа `Tue, 13 - 16`, ссылка на сайт, ссылка на репозиторий, **полный 40-значный SHA** коммита v1.0 (дам команду) и `Claude (claude.ai)`. Файл к форме **не прикладывай**.

Архив ниже. Как хостинг, появилась `htdocs`?

## Output used
- Instagram link, submission.json values, list of guide changes.

## Problems found
- My group value "Tuesday 13-16" did not match the required format; fixed to "Tue, 13 - 16".

## Changes made
- None beyond the request.

## Verification sources
- Text diff of TSIS #01 Submission Guide (old vs 1_1), diff of template README; browser check of contact links (T-44)
