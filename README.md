# TSIS #01 personal website — Mariya Biryukova

## Student
Mariya Biryukova · Student ID 24B031006 · KBTU, School of Information Technology and Engineering, Computer Systems and Software, 3rd year.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17` (updated course template).

## Links
- Website (HTTPS): _added after deployment_
- Repository: https://github.com/MariaBir31/tsis01-24B031006
- Vibe-coding platform: Claude (claude.ai), see `submission/02_Source.txt`

## Scope
"Masha·Records" — a one-page personal website in **Kazakh, Russian and English** styled as a lamp-lit record room. Sections: intro with a working turntable (original Web Audio melody), education, completed subjects, hobbies/achievements/activities (record shelf + photo gallery), projects and skills, future plans, contact, privacy. Static HTML/CSS/JavaScript, hosted on InfinityFree. Requirements: `docs/requirements.csv`.

## How to run
No build step and no dependencies.
```bash
# local preview
cd src && python3 -m http.server 8000   # open http://localhost:8000
# automated checks (needs: pip install playwright && playwright install chromium)
python3 docs/evidence/auto-check.py "$PWD/src" docs/evidence
```
Deploy: upload the **contents** of `src/` (including `.htaccess`) to `htdocs/` on InfinityFree.

## Repository map
```
src/                    website (uploaded to htdocs)
  index.html            page structure, data-i18n keys
  404.html              error page (KK/RU/EN)
  .htaccess             HTTPS redirect, 404, headers
  assets/js/i18n.js     ALL text in kk/ru/en + links config
  assets/js/app.js      language switch, rendering, menu, form
  assets/js/player.js   Web Audio turntable
  assets/css/style.css  styles
  assets/img/           own photos (metadata removed), favicon
docs/                   requirements, privacy, design, tests, review, deployment, reflection
  diagrams/             Mermaid sources + SVG wireframes
  evidence/             screenshots, initial prompt, first output, test script
ai/                     AI exchanges (exact prompts and responses)
submission/             final PDFs, demo file, presentation
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
