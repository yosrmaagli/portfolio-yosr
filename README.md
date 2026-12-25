# Yosr Maagli · Embedded Software Engineer

[Live portfolio](https://yosr-maagli.web.app/) · [Projets en français](https://yosr-maagli.web.app/?lang=fr#projects) · [CV (PDF)](https://yosr-maagli.web.app/Yosr-Maagli-CV.pdf) · [LinkedIn](https://www.linkedin.com/in/yosr-maagli-5068b7286/)

I develop C/C++ firmware for STM32 smart electricity meters at SIAME. I work on G3-Hybrid networks, test G3-PLC and RF links separately with Python, and diagnose DLMS/COSEM communication faults over optical UART.
This repository contains the English and French versions of my portfolio, built with React, Vite, Chakra UI and i18next.

[![Portfolio preview showing Yosr Maagli and the projects section](docs/portfolio-preview.png)](https://yosr-maagli.web.app/)

## Selected engineering projects

| Project                                                                                                      | What I built                                                                                 |
| ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| [Industrial IoT monitoring](https://yosr-maagli.web.app/?lang=en&project=industrial-iot-monitoring#projects) | A Raspberry Pi dashboard for machine temperature, vibration and current readings.            |
| [Drone telemetry](https://yosr-maagli.web.app/?lang=en&project=drone-dashboard#projects)                     | A Python interface combining GPS and environmental measurements from STM32 and ESP32 boards. |
| [Industrial furnace control](https://yosr-maagli.web.app/?lang=en&project=furnace_control#projects)          | ESP32 actuator control with MQTT data collection and MATLAB analysis.                        |
| [Connected weather station](https://yosr-maagli.web.app/?lang=en&project=weather-station#projects)           | A NodeMCU station with live measurements in a custom web interface.                          |
| [All-terrain robot](https://yosr-maagli.web.app/?lang=en&project=all-terrain-robot#projects)                 | An ESP32 rover with stepper motor control and obstacle detection.                            |

The project photos show similar equipment. [Photo credits and sources](docs/visuels-projets.md).

## Develop

Use Node.js 22.12+ or a newer supported LTS release.

```sh
git clone https://github.com/yosrmaagli/portfolio-yosr.git
cd portfolio-yosr
npm ci
npm run dev
```

## Validate

```sh
npm run lint
npm run build
npx playwright install chromium webkit
npm test
```

The Chrome projects use installed Google Chrome (`channel: 'chrome'`). Install
Chrome locally, or remove that setting in `playwright.config.js` to use the
Playwright Chromium installed above. WebKit exercises Safari's rendering engine;
this is browser emulation, not a substitute for checking a physical iPhone.

`npm run check` runs lint, the production build, and browser tests in sequence.
Tests start a production preview on port 4173; keep that port free. HTML reports
and failure screenshots/traces are written to ignored local directories.
`npm run format` applies the repository's Prettier configuration.

## Edit the portfolio

- `src/App.jsx`: page composition.
- `src/components/sections/`: one component per visible section.
- `src/components/layout/`: header, mobile navigation, language switch, footer.
- `src/components/projects/`: project dialog and a recovery view for loading failures.
- `src/components/skills/`: skill details and links to related work.
- `src/components/contact/`: private, in-memory email draft composer.
- `src/components/ui/`: shared headings, tags, project flows, and text rendering.
- `src/hooks/`: section tracking, project URL state, metadata, clipboard feedback.
- `src/data/`: project, experience, education, skill records, and contact constants.
- `src/locales/en.json` and `fr.json`: keep translation keys aligned.
- `src/styles/`: light/dark tokens, interaction and responsive refinements, print.
- `src/App.css`: section layouts and visual styles.
- `public/`: favicon, sharing image, contact card, CV, robots, and sitemap.

The French and English CV buttons download `public/Yosr-Maagli-CV.pdf`.
Replace that file to update the CV. It includes a phone number and will be
public when the site is deployed. The portfolio link in the PDF opens
[the projects section](https://yosr-maagli.web.app/#projects).

Rich HTML in translations is trusted, repository-owned content. Do not send user
input, CMS responses, or other remote HTML into `HtmlBlock` without sanitization.

To add a project, add a unique record to `projectsData.js` with its translation
key, categories (`monitoring` and/or `control`), technology names for search,
verified `skillIds` from
`skillsData.js`, and the matching title,
summary, details, chips, flow and image description in both locales. Include the
year and the photo credit with each project. See [the photo credits](docs/visuels-projets.md).

## Visitor features

- Language follows an explicit shared-link `lang=en`/`lang=fr`, then a saved
  preference or the browser language; English is the
  fallback. Blocked preference storage does not stop the site from loading.
- System light/dark mode with a persistent manual switch.
- Native section anchors, keyboard skip link, and a phone drawer with all sections.
- Search projects by title, technology, or case-study text. Category and skill
  filters combine with search, with clear empty results and reset controls.
  Search and filters persist in the URL (`q`, `category`, and `skill`).
- Direct project links such as
  `/?project=drone-dashboard#projects` support refresh and browser back/forward.
- Explore all 34 skills in keyboard-accessible dialogs, with links to related
  projects or professional experience.
- Copy email/project links, or use native sharing when available. Shared project
  links include the selected language. Failed/cancelled shares are handled.
- If the optional project-dialog script fails to download, an accessible recovery
  view renders the complete notes and email link from already-loaded content.
- Project-specific email subjects; email and LinkedIn links use the visitor's apps.
- Prepare and preview an email draft, open it in the visitor's email app, or copy
  it. Fields stay in memory for the current visit; there is no submission backend.
- Download a vCard contact file with the public email, LinkedIn, and city.
- “Print portfolio” uses the browser's print/Save as PDF dialog. It includes all
  projects even while filtered and uses a legible light layout.
- A contact fallback remains available when JavaScript is disabled.

## Hosting

Firebase Hosting serves `dist/`, configured in `firebase.json`; the project ID
is in `.firebaserc`. Build before deploying. Source changes are not published
automatically; Firebase Hosting releases require an explicit deployment.

When changing the public URL or contact information, also update `index.html`
(including structured data and sharing metadata), `public/robots.txt`, and
`public/sitemap.xml`, and `public/yosr-maagli.vcf`. No analytics or contact-form
backend is configured.

See [the initial audit and task list](docs/website-audit.md) for background.
