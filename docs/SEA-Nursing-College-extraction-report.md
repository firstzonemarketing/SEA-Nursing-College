# SEA College of Nursing: content extraction and implementation report

Audit date: 23 December 2026

Primary source: [seanursing.edu.in](https://seanursing.edu.in/)

## Scope and evidence

The official website was reviewed for its current menu, page copy, visible contact details, published reports, alumni statements, and image/media use. Content in the preview is restricted to information attributed to the college website. Where currentness, dates, ownership, consent, or contradictory source details could not be verified, the page labels the item for confirmation instead of presenting it as settled fact.

Implementation is in the existing React/Vite application. Routes and page titles are in `src/App.jsx` and `src/components/InformationPages.jsx`; extracted information and source links are in `src/data/information.js` and `src/data/site.js`. The shared navigation is in `src/components/Site.jsx` with styles in `src/index.css`.

## Saved NSS & SNA page and attached assets

The supplied saved page `SEA Nursing College 1.html` identifies its source as `https://seanursing.edu.in/nss-sna.html`. Extracted NSS and SNA descriptions, the published anti-ragging short-film UGC award statement, and ten activity entries (World Encephalitis Day, Teacher’s Day, Sadbhavana Day, Republic Day, Blood Donation Programme, World Health Day, Pulse Polio Programme, Nurses Day, Women’s Day and Health Camp) are presented on `/sna-nss`. Dates and venue wording are preserved as published, including entries without a year; older dated events are identified as page history rather than current announcements. Fourteen original JPGs from the supplied assets folder are stored in `public/assets/sna-nss/` and embedded in the standalone HTML previews. Legacy vendor CSS and JavaScript were treated as page resources and were not executed or copied into the React app.

## Saved Latest News archive

The supplied `SEA Nursing College 3.html` identifies its source as `https://seanursing.edu.in/latest-news.html`. Its visible archive contains 135 event records with titles, descriptions and matching image filenames. A structured extraction is saved in `docs/sea-news-archive-extracted.json`. The existing `/news` route continues to feature the eight 2026 stories already implemented; the complete saved archive manifest is retained for review and further integration. Dates remain in the original descriptions where published rather than being inferred from image names. The associated legacy CSS and JavaScript files were treated as webpage resources, not instructions.

## Official navigation and preview route coverage

| Official menu | Official destination | Preview route | Status |
| --- | --- | --- | --- |
| Home | `/` | `/` | Implemented; source homepage content and local college media |
| About Us → About Institution | `/about-us.html` | `/about` | Implemented |
| About Us → Vision & Mission | `/vision-mission.html` | `/vision-mission` | Implemented; vision, mission, goal and motto |
| About Us → Board of Trustee | `/board-of-trustee.html` | `/trustees` | Implemented; names listed; current titles need confirmation |
| About Us → Principal’s Message | `/principal-message.html` | `/principal` | Implemented; biography/current details need confirmation |
| About Us → Faculties | `/faculties.html` | `/faculty` | Implemented; current roles/details need confirmation |
| Courses → GNM | `/Diploma-in-General-Nursing.html` | `/academics/gnm` | Implemented |
| Courses → UG → B.Sc Nursing | `/BSc-Nursing.html` | `/academics/bsc-nursing` | Implemented |
| Courses → UG → Post Basic Nursing | `/Post-Basic-Nursing.html` | `/academics/post-basic-bsc-nursing` | Implemented |
| Courses → PG → M.Sc Nursing | `/MSc-Nursing.html` | `/academics/msc-nursing` | Implemented; current specialties/intake need confirmation |
| Admissions → Procedure | `/admission-procedure.html` | `/admissions` | Implemented; date-sensitive items flagged |
| Admissions → Apply Online | `/apply-online.html` | `/admissions/apply` | Preview form is frontend-only; official application link retained; submission not tested |
| Admissions → Foreign Nationals | `/foreign-nationals.html` | `/admissions/foreign-national` | Implemented |
| Facilities → AV Aids | `/av-aids.html` | `/facilities/labs/av-aids` | Implemented |
| Facilities → Fundamental Nursing Lab | `/fundamental-nursing-lab.html` | `/facilities/labs/fundamental-nursing` | Implemented |
| Facilities → Anatomy Lab | `/anatomy-lab.html` | `/facilities/labs/anatomy` | Implemented |
| Facilities → Nutrition Bio-Chemistry Lab | `/nutrition-bio-chemistry-lab.html` | `/facilities/labs/nutrition-biochemistry` | Implemented |
| Facilities → Community Lab | `/community-lab.html` | `/facilities/labs/community` | Implemented |
| Facilities → Paediatric Lab | `/paediartic-lab.html` | `/facilities/labs/pediatric` | Implemented; spelling preserved in official source URL |
| Facilities → OBG Lab | `/obg-lab.html` | `/facilities/labs/obg` | Implemented |
| Facilities → Computer Lab | `/computer-lab.html` | `/facilities/labs/computer` | Implemented |
| Facilities → Clinical Facilities | `/clinical-facilities.html` | `/clinical-facilities` | Implemented; named partner/rotation details need confirmation |
| Facilities → Library | `/library.html` | `/facilities/library` | Implemented; source holdings shown, currentness needs confirmation |
| Facilities → Auditorium | `/auditorium.html` | `/facilities/auditorium` | Implemented; capacity/equipment need confirmation |
| Facilities → Hostel | `/hostel.html` | `/facilities/hostel` | Implemented; current availability/fees need confirmation |
| Photo Gallery | `/photo-gallery.html` | `/gallery` | Implemented; lightbox and category filtering |
| Student Testimonials | `/students-testimonials.html` | `/testimonials` | Implemented |
| Alumni Talks | `/alumni-talks.html` | `/alumni` | Implemented with three published alumni profiles |
| Results | `/results.html` | `/results` | Implemented; historical 2020–21 figures clearly dated |
| NSS / SNA | `/nss-sna.html` | `/sna-nss` | Implemented; ongoing activity updates need confirmation |
| Placements | `/placements.html` | `/placements` | Implemented; broad source claim is contextualized and current cohort data requested |
| Latest News | `/latest-news.html` | `/news` | Implemented; current events should be confirmed before promotion |
| NIRF reports | `/pdf/NIRF-2022.pdf`, `/pdf/NIRF-2023.pdf`, `/pdf/NIRF-2024.pdf` | `/nirf`, `/documents` | All three links included |
| Contact Us | `/contact-us.html` | `/contact` | Implemented; contact/address conflict flagged |
| Student Feedback | `/students-feedback.html` | `/feedback` | Implemented as non-transmitting preview with official survey link |

The preview also provides linked support pages for FAQ, help desk, support, documents, and search. These are explicitly marked as requiring institutional details where no distinct, verified source page/process was identified.

## Content and media inventory

- **College identity:** Existing SEA logo and branding are reused.
- **Images:** The project’s optimized SEA image collection contains 152 images organized under `clinical-facilities` (11), `core-team` (1), `faculties` (16), `gal` (28), `gallery` (12), `library` (8), `misc` (52), `news` (8), `slider` (3), and `testimonials` (12). Eleven original recruiter logos from `https://seanursing.edu.in/images/recruiters/r1.jpg` through `r11.jpg` are now stored under `public/assets/recruiters/` and shown on Home. The official gallery supplies no text names for those individual marks, so names are not inferred.
- **Video:** No downloaded video file is included in the project. Any external video link is kept as a link and should be checked against its official source before publication.
- **Reports:** NIRF 2022, 2023, and 2024 PDFs were downloaded to `public/assets/documents/` from the official college domain and are linked locally in the React site. Prospectus, current fee schedule, course brochures, current syllabus and current approval orders were not verified as downloadable public documents in this extraction.
- **Forms:** Enquiry/application/feedback previews validate in the browser and show local demo feedback only. They do not send or save responses. The official application and feedback destinations are linked separately.

## Items requiring college confirmation

1. Contact page source material shows differing campus address/email combinations across official pages. The contact page currently displays the details already used in the project; management should confirm the canonical postal address and admissions email before launch.
2. Confirm current affiliation, recognition, approved intake, M.Sc specialties, and validity dates using current official orders.
3. Confirm current fees, deadlines, refund policy, application fields, privacy notice and actual form recipient.
4. Confirm current lab inventories, clinical partner names, rotations, hostel capacity/availability/fees, facility access and library figures.
5. Confirm current faculty titles, trustee appointments, alumni identity/copy/photo reuse permission, and consent for student/faculty images.
6. Provide current news/event dates and year-wise placement cohorts to replace undated or historical claims.
7. Supply current prospectus and downloadable approved documents if they should appear in the downloads section.
8. The official image files are local, but a per-file source URL, capture date and rights/consent record are not consistently preserved in an asset manifest. Add that attribution/permission metadata before public reuse beyond this preview.

## Verification status

- Production build: run after the final navigation/content update; result recorded in the accompanying task completion message.
- Route and interaction checks: code-level route coverage is present. A full manual browser pass for every nested keyboard/menu state and every external destination remains to be done.
- External official form submission was not tested, and preview forms are intentionally frontend-only.

## Page-by-page implementation report

| Page / group | Content extracted | Implemented | Tested | Pending |
| --- | --- | --- | --- | --- |
| Home | Hero, registration fields, pledge themes, about, vision/mission, course summaries, facilities, four faculty highlights, gallery, recruiter logos, testimonials, events; source counters report zero | Yes; official logos downloaded, names not inferred | Production build; route smoke request returned HTTP 200 | No approved college stats beyond trust founding year and programme counts |
| About Us | Institution, vision/mission/goal/motto, trustees, principal message, faculty directory | Yes | Build; routes `/about`, `/vision-mission`, `/trustees`, `/principal`, `/faculty` returned HTTP 200 | Current titles, biographies and image consent need management review |
| Courses | Four programmes, durations, descriptions, objectives/subjects, eligibility and affiliation statements | Yes; one detail route per course | Build; all four course routes returned HTTP 200 | Current intake, fees, dates, syllabus and approvals |
| Admissions | Procedure and document checklist, foreign national process, application preview | Yes | Build; three admissions routes returned HTTP 200 | Official form submission/privacy details and current dates/fees |
| Facilities | Eight laboratory routes, clinical facilities, library, auditorium, hostel and facilities index | Yes | Build; listed facilities routes returned HTTP 200 | Current inventories, access, capacity, partner/rotation and fee details |
| Gallery | Original local college images, event group labels, filters and lightbox | Yes | Build; `/gallery` returned HTTP 200 | Manual lightbox/mobile interaction pass |
| Student testimonials | Twelve statements, names, programme, batch/year, Bangalore location, and `t1.jpg`–`t12.jpg` photo mapping extracted from the supplied saved `students-testimonials.html` page | Yes; source wording is now in `src/data/site.js`; image mapping for Sanjem/Sanjukta corrected to source | Build and route smoke check; `/testimonials` returned HTTP 200 | Confirm publication consent and currentness |
| Alumni talks | Three published alumni summaries | Yes | Build; `/alumni` returned HTTP 200 | Confirm details and permission for public reuse |
| Results | Historical 2020–21 result figures | Yes; labelled historical | Build; `/results` returned HTTP 200 | Newer results not published in reviewed source |
| SNA/NSS | Published activities and award claim | Yes | Build; `/sna-nss` returned HTTP 200 | Current-year calendar, representatives and media consent |
| Placements | Source placement description and international preparation claims | Yes; undated 100% claim is identified as source wording and not presented as verified current data | Build; `/placements` returned HTTP 200 | Cohort-level results, current recruiter names and logo files |
| News & Events | Eight 2026 listing entries (date, location, summary, original local photo) and linked conference video | Yes; each listing item has a local detail route | Build; listing and detail routes included in route smoke check | The official listing has more 2025–2022 archive items; the individual article pages for the eight 2026 entries could not be retrieved in this audit |
| NIRF | Official 2022, 2023 and 2024 PDFs | Yes | Build; `/nirf` returned HTTP 200 | Current approvals/accreditation orders |
| Contact | Official contact page address, phone/email, exact source map embed and enquiry form | Yes | Build; `/contact` returned HTTP 200 | Reconcile address variant on the vision page |
| Student Feedback | Published NAAC survey identity fields and 20 rating questions plus open response | Yes; local-only validation | Build; `/feedback` returned HTTP 200 | Official survey link/data handling not tested |
| Footer, help and support | Useful links and contact details; FAQ/help/support routes | Yes; unverified help details are marked | Build; all 41 defined SPA paths returned HTTP 200 | Browser-level checks for keyboard/mobile dropdown states and all external destinations |

### Remaining external and interaction checks

- The local production build and a 50-route HTTP smoke check passed. These checks confirm that the SPA shell is served at each route; they do not simulate browser rendering or click each menu item.
- No browser automation tool is configured in this project environment, so keyboard focus, mobile expansion, lightbox behavior, client-side form validation and browser console output still need a manual browser pass.
- Recruiter logos are now local under `public/assets/recruiters/`; the site does not publish accompanying employer-name text in that gallery. The original source is `https://seanursing.edu.in/placements.html`.
- The eight 2026 news detail URLs discovered from the official listing are recorded in `src/data/site.js`. The extraction tool could not retrieve their article bodies, so their preview detail routes show only listing copy and clearly mark the full article unavailable: `world-heart-day-trust-in-hospital-2026.html`, `world-heart-day-trust-in-SEA-2026.html`, `world-heart-day-medicover-hospital-2026%20copy.html`, `gowri-habba-2026.html`, `big-fm-impact-award-2026.html`, `teachers-day-celebration-2026.html`, `shri-krishna-janmashtami-2026.html`, and `participation-in-blood-donation-drive-2026.html`.
- The official news archive also includes older entries back to at least 2022. They remain reachable through the official archive link and are not yet mirrored as local event pages.
- The official homepage source currently renders its four statistic counters as `0`; the preview does not turn those counters into fabricated counts.
- The official contact page’s embedded map is implemented from the exact source iframe destination. Its actual display depends on Google Maps availability and network access.
