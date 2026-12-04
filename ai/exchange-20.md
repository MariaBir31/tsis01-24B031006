---
id: 20
date: 2026-12-04
tool: Claude (claude.ai, agent workspace)
model: Claude Opus 5.5
stage: refactoring
---
## Prompt summary
Snow should be off at first and the lamp on, so the visitor can turn the snow on (and the lamp off) for a "wow" effect.

## Exact prompt
```
прости любимый. но исправь. хочу чтобы снег сначала не был включен. а лампа включена сначала. чтобы можно было включить снег - для большего вау эффекта. и выключить лампочку
```

## Complete response
(Before answering, the assistant: changed the snow default to off, renamed the storage key to site-snow-v2, set the initial aria-pressed and hidden canvas in HTML, changed the snow hint text in kk/ru/en and the hint condition (shown while snow is off), updated the automated snow test, ran the 21 checks, tested the first visit, snow toggle and reload in the browser with a screenshot, updated FR-13, AC-13, DD-07 and T-52, and committed. Then it answered:)

Готово! Так и правда эффектнее ❄

**При первом заходе:**
- 💡 **лампа горит**, комната тёплая (так было и раньше);
- ❄ **снега нет**;
- рядом тихие подсказки: «Нажмите на лампу 💡» и у снежинки **«Здесь можно включить снег ❄»**.

**Дальше гость сам** включает снег и выключает лампу, вот и вау-эффект. Выбор запоминается, а подсказка у снежинки пропадает навсегда, как только снег включили.

Важная деталь: память о снеге я перевела на новое имя. Иначе у тех, кто уже был на сайте (то есть у тебя 🙂), браузер помнил бы старое «снег включён». Теперь у всех, и у тебя тоже, первый заход будет без снега.

Проверила: все 21 автотест прошли, в том числе обновлённая проверка снега («по умолчанию выключен → включается → запоминается»). Требования, тест и решение по дизайну обновила.

## Output used
- New defaults and hint.

## Problems found
- Old saved choice in localStorage would have overridden the new default; solved with a new storage key.

## Changes made
- None beyond the request.

## Verification sources
- Browser test of first visit / toggle / reload (T-52); automated checks
