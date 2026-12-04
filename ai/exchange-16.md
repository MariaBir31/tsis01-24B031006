---
id: 16
date: 2026-12-04
tool: Claude (claude.ai, agent workspace)
model: Claude Opus 5.5
stage: debugging
---
## Prompt summary
Reported that the hints do not appear.

## Exact prompt
```
так нет подсказок.
```

## Complete response
(Before answering, the assistant: identified the cause (the shown-once flag in localStorage from my earlier visit); rewrote setupHints so that each hint is shown until its control is used; tested four visits in the browser; ran the 21 automated checks; updated FR-20, AC-19, DD-15, D-12 and T-47; committed. Then it answered:)

Подсказки на месте. Скорее всего, ты их уже видела при первом открытии. Я сделала так, чтобы они показывались **только один раз**, и браузер это запомнил, поэтому теперь они молчат. Неудобно, особенно когда тестируешь сама.

Переделала логику: каждая подсказка показывается **при каждом заходе, пока ты не нажмёшь на лампу или снежинку**. Нажала на лампу — подсказка про лампу больше не появится, и так же со снегом. Проверила:

| Ситуация | Лампа | Снег |
|---|---|---|
| 1-й заход | ✅ | ✅ |
| 2-й заход, ничего не нажимала | ✅ | ✅ |
| нажала лампу → новый заход | – | ✅ |
| нажала и снег → новый заход | – | – |

Память теперь хранится под новым именем, так что у тебя подсказки **сразу появятся снова**: просто открой `src/index.html` из нового архива. Появляются примерно через секунду после загрузки и держатся 9 секунд.

Записала это как баг D-12, найденный тобой (тест T-47). Это уже второй баг, который нашла ты, это хорошо для отчёта по тестированию 👍

## Output used
- New hint logic.

## Problems found
- D-12: the "show once" design was confusing in practice; found by me.

## Changes made
- None beyond the fix.

## Verification sources
- Browser test of four visits (T-47); automated checks
