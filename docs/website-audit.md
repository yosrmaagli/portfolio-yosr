# Portfolio audit and task list

Started 9 September 2026 from `main` (`759650e`), verified against `origin/main`.
Work branch: `codex/portfolio-audit`. Existing uncommitted work is preserved; the
pre-audit source snapshot is in the ignored `artifacts/before-audit/` directory.

## Tasks

- [x] P1: Make section navigation and browser history reliable, including phone drawer focus and all page sections.
- [x] P1: Fix touch targets, narrow layouts, dialog scrolling, contrast, and keyboard accessibility.
- [x] P1: Keep all content visible with reduced motion and when animation APIs are unavailable.
- [x] P1: Handle blocked browser storage and synchronize English/French metadata and control labels.
- [x] P2: Add project filters and shareable project detail links, with a useful contact action.
- [x] P2: Add a printable portfolio and footer navigation.
- [x] P2: Extract page sections, shared presentation components, navigation, and metadata into focused modules.
- [x] P2: Split translations by language and remove obsolete template components/files.
- [x] P2: Add repeatable browser and accessibility checks, plus useful project documentation.
- [x] P2: Verify the production build across small phones, tablets, and desktop in both themes and languages.

## Baseline findings

- `App.jsx` contains approximately 1,000 lines covering the entire site, dialogs,
  navigation, metadata, theme tokens, and rich-text rendering. Unused older section
  components coexist with the live implementation.
- The navigation component is declared inside `App`, causing its subtree to
  remount on every state change. Scroll offsets are applied twice and delayed
  repeated scrolling can interfere with user input. Home, leadership, and profile
  are missing from the active-section observer.
- Mobile menu dialogs lack a title, some control labels remain English in French,
  and project flows contain spans directly inside ordered lists.
- Several phone controls are only 30–40px tall. Blue text and button colors need
  contrast checks. Important content starts hidden until an observer reveals it.
- Language storage is read at module load without error handling, which can stop
  the site from rendering when storage access is restricted.
- Project details cannot be shared or reopened by URL. There is no print layout
  or footer for returning through this long page.
- `public/index.html` is an obsolete Firebase welcome page. README is the Vite
  template. There is no browser regression suite.
- Baseline lint and production build pass; the page has no JavaScript errors at
  390px. Baseline screenshots are saved under `artifacts/`.

## Validation and remaining work

Completed all tasks above.

- `npm run check`: lint, production build, and **30/30 browser tests passed**.
- Browser engines: installed Chrome (desktop and phone), plus Playwright WebKit.
- Layout widths: 320, 360, 390, 768, 1024, 1121, and 1440px across English/French.
  Tests check both document overflow and overflowing non-decorative descendants.
- Axe checks report no violations for the page in both languages and themes,
  and for the project dialog and phone navigation drawer.
- Checked all four projects, category counts, direct project URLs, reload,
  browser back/forward, Escape, restored focus, section anchors, the skip link,
  email/project clipboard success and failure, and contact links.
- Confirmed the page renders with blocked local storage and without
  IntersectionObserver. No content depends on scroll-reveal JavaScript.
- Print checks include all projects while filtered, contact details, and a white
  layout from dark mode. Rendered and visually reviewed all four A4 pages in
  **both English and French**. The print button supports browser Save as PDF.
- Verified translation key parity. A new visitor's language can follow the
  browser; the saved selection remains optional.
- `npm audit` after compatible patches and removal of the unused Chakra icon
  dependency reports **0 vulnerabilities** (previously 7).
- Saved section screenshots and print review evidence under the ignored
  `artifacts/review/` directory. The pre-audit source remains in
  `artifacts/before-audit/`.

## Implementation notes

`App.jsx` is now a small composition of nine section components. Header, footer,
language switch, project dialog, shared UI, navigation, clipboard, URL state,
metadata, and language preferences have their own modules. Color tokens are CSS
variables inherited by the page and portals. Translations live in separate JSON
files. The project dialog is loaded on demand and remains mounted through its
exit to preserve browser-history focus behavior.

Removed unused legacy section components, the Firebase welcome page, and the
Vite placeholder icon. Added a portfolio favicon, JavaScript-disabled contact
fallback, formatter configuration, and a project-specific README. Existing
optimized images, content, SEO metadata, and uncommitted changes were retained.

## Scope and follow-up

Implementation was prepared on `codex/portfolio-audit` from the verified `main` baseline.
Firebase Hosting releases are deployed explicitly from the production build.
Browser emulation includes WebKit, but a physical iPhone was not available.
Email actions open the visitor's mail application; there is no contact backend.
The social preview image and production SEO URL use the existing Firebase site.

Future content improvements can include an owner-approved CV, source repository
links, and genuine project photos or demonstration videos when available.

## Feature expansion — September 9, 2026

- [x] Search all project titles, technology tags, and case-study notes, ignoring
      case and accents. Combine search with categories and explicit skill mappings.
- [x] Preserve search and filters in URLs, with reload/history support, visible
      result counts, removable skill filters, and an empty-results reset.
- [x] Open all 30 existing skill descriptions in accessible dialogs. Link verified
      related projects and provide an experience link for other skills.
- [x] Share language-specific project links through native phone sharing, with
      clipboard fallback and silent handling of cancelled shares.
- [x] Prepare, validate, preview, and copy an email draft. Open the visitor's email
      app using safely encoded fields. Keep drafts in memory, with no server storage.
- [x] Download a contact card containing the existing public contact information.
- [x] Recover from a failed project-dialog download by showing the complete notes
      and contact link using content already loaded with the portfolio.
- [x] Translate all new controls into English/French and adapt them to small
      screens, keyboard interaction, both color themes, and print layouts.
- [x] Complete final browser regression checks: lint and production build pass,
      with 51 browser tests across desktop Chrome, phone Chrome, and phone WebKit.

New coverage includes combined search and filters, accent-insensitive matching,
all 30 skill dialogs, related-work navigation, native-share success/cancellation/
fallback, email validation and URL encoding, vCard download, script-load failure
recovery, and accessibility/overflow checks with the new features expanded.
English and French each contain 296 matching translation keys. Visual review
artifacts are saved under the ignored `artifacts/features/` directory.

The skill-to-project references live in `projectsData.js`; only associations
supported by the existing case studies were added. URL helpers, search matching,
filter state, skill details, contact drafting, and download recovery are separate
modules. The recovery view deliberately requires no additional script download;
WebKit reused a failed module request even after reload in the failure test.
