---
id: 21
date: 2026-12-04
tool: Claude (claude.ai, agent workspace)
model: Claude Opus 5.5
stage: debugging
---
## Prompt summary
Deployment was blocked: InfinityFree FTP answered "530 Login authentication failed" and File Manager showed an empty root. The teacher sent the InfinityFree article "Help, I cannot connect to FTP"; Mariya sent screenshots of it and asked for exact steps.

## Exact prompt
```
так вот посмотри еще раз ссылку и шаг за шагом что куда нажимать еще раз
```
(with five screenshots of the article https://forum.infinityfree.com/docs?ascending=false&category=21&topic=49307)

## Complete response
Статья говорит сделать **три вещи**, по порядку. Вкладку с форумом можно закрыть, дальше работаем на **первой вкладке** «Manage masha-records…».

**Шаг 1. Один раз войти в Control Panel.** Это главное.
1. Слева нажми **Hosting Account** со стрелочкой ⌄, раскроется список. Ищи **Control Panel**. Если там её нет, раскрой **Advanced** ⌄, она может быть там.
2. Нажми её. Откроется новая вкладка с панелью. Если попросят, нажми **I Approve**.
3. Дождись, пока панель загрузится полностью. Больше там ничего не делай.

👉 Пришли скриншот раскрытого меню, если не найдёшь кнопку.

**Шаг 2. Сменить пароль хостинга.**
1. Вернись на вкладку Manage. Слева: **Hosting Account** ⌄ → **Settings / Edit Account** (или похожее), там раздел **Hosting Account Password**.
2. Придумай новый пароль: латинские буквы и цифры, без символов. Сохрани.
3. **Ещё раз зайди в Control Panel**, как в шаге 1. Статья прямо говорит сделать это после смены пароля.

**Шаг 3. Подождать 5–10 минут и подключиться в Cyberduck.**
Open Connection:
- **FTP (File Transfer Protocol)**
- Server: **`ftp.epizy.com`**. Это запасной адрес из статьи. Если не сработает, вставь **`185.27.134.11`**.
- Port: `21`, Username: `[hosting username hidden]`
- Password: **новый**, введи руками.
- **Connect**

Если подключится, ты увидишь папку **htdocs**, и дальше всё просто. Можно сначала проверить через File Manager: после шагов 1–2 он тоже должен показать htdocs.

Начинай с шага 1 и пришли, что видишь в меню слева.

## Output used
- Step 1 only: logging in to the Control Panel once. After that File Manager showed `htdocs`; steps 2-3 were not needed.

## Problems found
- The assistant first explained the 530 error as a wrong password or an IP block after failed logins; the real cause (Control Panel never opened after account creation) came from the article the teacher sent.
- Menu names in the new InfinityFree dashboard were guessed ("Hosting Account" / "Advanced"); Mariya found the Control Panel herself.

## Changes made
- No code changes. Upload done through File Manager ("Upload & Extract" of a zip with the contents of `src/`), `__MACOSX` deleted, `.htaccess` uploaded after HTTPS was confirmed. Recorded in `docs/06_deployment.md`.

## Verification sources
- InfinityFree article "Help, I cannot connect to FTP" (sent by the teacher).
- Screenshots: `docs/evidence/deploy-filemanager-root.png`, `deploy-htdocs.png`, `deploy-https-home.png`; tests T-17, T-18, T-56.
