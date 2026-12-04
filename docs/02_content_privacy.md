# Content, privacy and ethics

## Content inventory
All text exists in Kazakh, Russian and English in `src/assets/js/i18n.js` (same keys in all three languages).

| Item | KK | RU | EN | Source / owner |
|---|---|---|---|---|
| Intro, education, subjects, activities, projects, plans, contact, privacy texts | ✓ | ✓ | ✓ | Written by me with AI drafting; facts provided and checked by me |
| Navigation, buttons, player labels, form labels and validation messages | ✓ | ✓ | ✓ | Same |
| Page title and meta description | ✓ | ✓ | ✓ | Same |
| 404 page text | ✓ | ✓ | ✓ | Same |
| `mirror.jpg` (mirror selfie) | — | — | — | My own photo |
| `turntable.jpg` | — | — | — | My own photo of my turntable; album cover cropped out (label blur removed on 2026-12-04: the label shows only text) |
| `shelf.jpg` | — | — | — | My own photo of a corner of my room (figurines, brick-built flowers, posters); added 2026-12-04, replacing `figures.jpg` |
| `bookshelf.jpg` | — | — | — | My own photo of my bookshelf (books, brick-built flowers, figurines I own); added 2026-12-04, replacing an intermediate `paintings.jpg` that Mariya decided not to use |
| `art-whale.jpg`, `art-sunflowers.jpg`, `art-chimney.jpg`, `art-witch-cat.jpg` | — | — | — | My own original digital drawings; captions and alt text in KK/RU/EN. Fan art (characters owned by Studio Ghibli, Marvel/Sony, Moomin Characters) deliberately not published |
| Book shelf lines and blind-box facts | ✓ | ✓ | ✓ | Written by me/AI from facts I gave; no quotations from books; no publisher cover images |
| `favicon.svg`, turntable, vinyl label and record-shelf cover designs | — | — | — | Made in CSS/SVG for this project (2026-12-03: my selfie was removed from the vinyl label; real album covers deliberately not used) |
| Music | — | — | — | Original melody generated in code (player.js); no recordings |
| Fonts Cormorant Garamond, Montserrat | — | — | — | Google Fonts, SIL Open Font License 1.1 (see LICENSES.md) |

## Classification of personal details
| Detail | Class | Note |
|---|---|---|
| Full name, photos of myself | Public | I agree to publish |
| University, school, major, year of study | Public | |
| Previous schools (School No. 131, Lyceum No. 134, Almaty) | Public | No years or class numbers |
| Hobbies, music taste, achievements (volleyball team, book marathon certificate) | Public | Certificate described, not shown |
| GitHub profile | Public | Contact method |
| Instagram profile `millness_s` | Public | Added 2026-12-04 at my request; I checked that the profile shows nothing I would not show on a university site |
| Student ID | Public only in repository name and submission (required by course) | Not shown on the site |
| E-mail | Omitted (decided 2026-12-05) | Not published; contact through GitHub and Instagram; the form stays hidden |
| Personal facts I chose to share (2026-12-04; blind box reduced to 8 facts on 2026-12-04, honours, Loki, sister and whales stay only in the About me text): height 180 cm, born on the last day of summer (day only, no year), German shepherd Loki, older sister studied at KBTU (no name), honours from both schools, Kino concert, 23 vinyl albums, ~90 000 minutes of music this year | Public | Given by me for the About me section and blind box; birth year is not published |
| Phone number, home address, full date of birth, grades, documents | Omitted | Never published |
| Photos of other people (friends in a framed collage) | Omitted | Cropped out; no permission needed because they are not shown |
| Testers (friend K., other students) | Private | Only an initial and "student" in the test report; their Telegram screenshot (name, profile photo) is not committed |
| Photo EXIF metadata (GPS, device) | Omitted | Images re-saved without metadata |

## Privacy and ethical risk assessment
- **Oversharing:** I publish only what is in the "Public" column. Photos were checked for addresses, documents and other people; EXIF was removed. The room photo still shows posters and products I own; nothing identifies where I live.
- **Copyright:** No song files or lyrics. Real album covers were considered for the record shelf and rejected (covers are copyrighted artwork and the repository and site are public); original abstract covers in the site palette are drawn in CSS instead. Band names are mentioned only as my taste. Album covers were cropped out of the turntable photo and the record label blurred. Collectible figures appear only as part of my own collection photo. Fonts are open licensed. All reused items are listed in LICENSES.md.
- **False claims:** The AI drafted descriptions of subjects; I checked each one against what we actually studied. Achievements are only the two real ones. The site says the Software Engineering course is "now", because it is not finished yet.
- **Bias in generated text:** AI text tends to exaggerate ("passionate expert"). I removed such words and kept neutral, factual tone in all three languages. Kazakh text was reviewed by me, not only machine-translated.
- **Account security:** GitHub and InfinityFree accounts use strong unique passwords and 2FA where available; no passwords, FTP data or tokens are in the repository or in the commit history.

## Contact method
GitHub profile link (https://github.com/MariaBir31) and my Instagram (https://www.instagram.com/millness_s/). No e-mail address, phone number or home address is shown. A validated form that would open the visitor's own e-mail app (`mailto:`) exists in the code but stays hidden, because Mariya decided not to publish an e-mail (2026-12-05).
