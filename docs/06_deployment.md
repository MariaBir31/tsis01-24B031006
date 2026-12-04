# Deployment and launch evidence

| Item | Value |
|---|---|
| Hosting | InfinityFree (free plan), free subdomain. Nothing was bought |
| Public URL (HTTPS) | https://masha-records.free.nf |
| Hosting account | created 2026-12-03, status Active (account login and FTP data are not recorded here) |
| Upload method | InfinityFree File Manager: contents of `src/` zipped and extracted into `htdocs/` ("Upload & Extract"); `.htaccess` and later fixes uploaded one by one ("Upload → Files") |
| Final commit (v1.0) | tag `v1.0`; the full 40-character SHA is given in the submission form (`git rev-parse v1.0`) |
| Launch date | 2026-12-04 (first public version); fixes D-13 to D-17 uploaded 2026-12-05 |
| SSL certificate | InfinityFree system-wide certificate for free subdomains. A custom certificate cannot be issued for a free subdomain: the SSL page says these are "automatically protected by a system-wide certificate" |

## How the upload went (what really happened)
1. 2026-12-03: account and subdomain created. File Manager showed an empty root ("0 items", no `htdocs`), FTP in Cyberduck (`ftpupload.net`, port 21, FTP-SSL) answered `530 Login authentication failed`.
2. 2026-12-04: InfinityFree had a "Members Area is unreachable" incident (status page, 13:20 UTC). After it was marked resolved, FTP still answered 530, and after several attempts the FTP connection only hung (probably a temporary block after failed logins).
3. Mariya asked the teacher; he sent the InfinityFree article "Help, I cannot connect to FTP". Its first step - log in to the hosting **Control Panel** once after the account is created - fixed it: after opening the Control Panel, File Manager showed `htdocs`, `.htaccess`, `.override` and "DO NOT UPLOAD HERE".
4. `index2.html` (InfinityFree placeholder) was deleted; `index.html`, `404.html`, `assets/` uploaded as a zip and extracted; the `__MACOSX` folder created by macOS was deleted; `.htaccess` uploaded last, after HTTPS was confirmed.
5. Uploaded file sizes were compared with the repository: `.htaccess` 854 B, `index.html` 14.7 KB, `404.html` 954 B - identical (T-56).

## Post-deployment checks
- [x] HTTPS opens; HTTP redirects to HTTPS (T-18; checked in a private window, because a normal window showed the cached http page)
- [x] KK / RU / EN; Kazakh letters render on iPhone and Android (T-19)
- [x] Links, images, 404 page (T-17) on desktop and phone
- [x] Real phones: iPhone Safari, iPhone Telegram browser, Android Chrome; laptop (T-20, T-21)
- [x] Manual test with another person (T-20, see `04_testing.md`)
- [x] Defects found on real phones fixed and re-uploaded: D-13 to D-17 (`04_testing.md`, Run 10)

## Screenshots (`docs/evidence/`)
| File | Shows |
|---|---|
| `deploy-https-home.png` | Home page over HTTPS (no "Not Secure") |
| `deploy-http-redirect-private.png` | http:// typed in a private window, opened as the secure site |
| `deploy-404.png`, `deploy-phone-404.png` | 404 page on Mac and iPhone |
| `deploy-htdocs.png` | `htdocs` after upload (`assets`, `.htaccess`, `404.html`, `index.html`) |
| `deploy-filemanager-root.png` | Root of the hosting account after the Control Panel login |
| `deploy-ftp-530.png` | Cyberduck error `530 Login authentication failed` |
| `deploy-status-outage.png` | InfinityFree status page: Members Area incident |
| `deploy-ssl-system-cert.png` | SSL page: free subdomains use the system-wide certificate |
| `d13-...`, `d15-...`, `d16-...`, `d17-...` | Phone defects before and after the fixes |

## Hosting limitations
- The free InfinityFree plan has outages that the student cannot control (Members Area incident on 2026-12-04).
- New accounts need one Control Panel login before FTP and File Manager work (not obvious from the dashboard).
- No custom SSL certificate on a free subdomain; the shared certificate is used.
- Browsers and in-app browsers (Telegram) keep old CSS/JS for a while; asset links therefore carry a version number (`?v=N`, D-15).
- The sandbox where the AI assistant worked cannot reach the public site, so deployed checks were done by Mariya on her devices and by testers.
