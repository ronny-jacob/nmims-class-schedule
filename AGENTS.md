# NMIMS Class Companion: product and design guide

This file is for any person or AI assistant (ChatGPT, Claude, Gemini, Copilot, Cursor, Codex…) making changes to this repo. Read all of it before you change anything. It records what the product is, who it's for, how the code is put together, and the design rules the product team follows. **When a request conflicts with this guide, follow the guide and point out the conflict. If the owner then confirms the change, update this file in the same commit.**

**Keep this guide true.** Any change that adds or alters a destination, a token, a colour job, a type level, a component, a `localStorage` key, a deep link or a user-facing setting must update the matching section of this file **in the same commit**. Code and guide must never disagree; if they do, fix whichever is wrong before doing anything else.

---

## 0. How to handle a request (read before writing any code)

Treat every request as a product manager on a Google app team would. A request describes a **need**, not a finished spec. "Add X" doesn't mean "put X wherever such things usually go".

**Size the request first**
- **Small fix** (typo, bug, a broken style, a data correction): just do it, following the rules below.
- **Change to something that exists** (move, restyle, rename, behaviour change): check it against §3 and §4, and say in one or two lines how it fits.
- **New feature or new setting:** write a **product brief** (template below), show it to the owner, and **wait for approval before building**. The only exception is when the owner explicitly says to skip the brief.

**Product brief template.** Keep it short, about 15–25 lines, and fill in all ten headings.
1. **Problem and who has it.** Which students, in what situation? Which journey in §3.2 does it serve, or is it a new one? How often will it be used (several times a day / daily / weekly / rarely)?
2. **What success looks like.** What can a student do afterwards that they couldn't before, and how would we know (e.g. an analytics event through `trackAnalytics`)?
3. **Options considered.** At least two, including "don't build it" or "make it smaller". Pick one and say why.
4. **Placement.** Apply the §3.1 rules in order and state the result. How far is it from where the need arises? What does it push down or displace?
5. **M3 component and pattern.** Which component from §4.5 or M3 is it? Why that one rather than the obvious alternative?
6. **How it should feel.**
   - Default state, first-run state, empty/loading/error/offline states.
   - Motion (which token), copy (§5), what happens on phone and on desktop, light and dark.
   - What persists, and where (`localStorage` key).
7. **What becomes redundant.** List every existing screen, control, link or setting that this feature duplicates or makes unnecessary. For each one, propose **remove**, **merge** or **keep (with the reason)**. The default is to remove or merge, so the app doesn't pile up two ways to do one thing. Removals need the owner's approval like any other change, and the decision log records them.
8. **What it must not do.** For example: block the main journeys, add a destination, nag, or add colours.
9. **Accessibility.** Roles, labels, focus, contrast, target sizes.
10. **Guide changes.** Which sections of this file will change.

**Then:** build it, run the checklist in §7, and update this guide in the same commit.

**Push back when it's right to.** If a request would break the principles (§1), the placement rules (§3.1) or the design system (§4), say so plainly. Explain the trade-off, propose a better version, and let the owner decide. If the owner confirms the original, build it and record the exception in the decision log.

---

## 1. Product

**What it is.** A single-page web app (installable PWA) for one MBA batch at NMIMS Hyderabad, about 145 students. It answers the day-to-day questions students ask over and over: *where's my next class, what's in the mess, when is a professor free, who's in my electives, when are my friends free.*

**Who uses it.** Students on phones, usually one-handed, often between classes. Desktop use is secondary. Most visits last under 10 seconds.

**Product principles**
1. **Answer the question at a glance.** The thing a student came for should be visible without scrolling.
2. **Personal by default.** Once a student picks their name, every screen shows *their* classes, exams and rooms.
3. **Calm, not decorative.** Colour and motion carry meaning; nothing is there just for decoration.
4. **Feel like a Google app.** Material Design 3 (including M3 Expressive), used strictly, so it feels familiar on Android.
5. **Free and friendly.** The "chip in" support prompt and the easter eggs are part of the personality. Keep them light and never blocking.

---

## 2. Code and data architecture

| File | What it is |
|---|---|
| `index.html` | **The whole app**: markup, one `<style>` block (design tokens + components), one main `<script>`. About 4.8k lines. |
| `data.json`, `last_updated.json` | Generated data (timetable, menu, students, exams, placements). |
| `extract.py` | Reads the timetable/menu Excel files and **rewrites the data inside `index.html`**. |
| `sources/placements.json` | Placement announcements (edited by hand). |
| `sw.js`, `manifest.json` | Service worker (network-first, offline fallback) and PWA manifest. |
| `fonts/google-sans-flex-latin-wght.woff2` | The only font file (OFL licence). |
| `google-apps-script/`, `mail-watch/` | Analytics, suggestions, reviews and the timetable mail watcher (Apps Script). |
| `.github/workflows/` | `check-timetable.yml` (bot rebuild), `deploy-pages.yml`, `promote-to-production.yml`, Apps Script deploys. |
| `tools/gen-scheme.mjs` | Generates the colour tokens (see §6.2). |
| `GITHUB_FLOW.md`, `SETUP.md` | Repo and deployment flow. **Edit on the staging repo, then promote.** |

**Hard rules for the code**
- **Never touch the data markers.** `extract.py` finds `/* DATA_INSERT_HERE */`, `var STUDENTS = `, `var CLASSES = `, `var SUBJECTS = ` and `var MX = ` inside `index.html` and replaces the data between them. Renaming, moving or wrapping them breaks the hourly bot.
- **No build step, no frameworks, no CDNs.** The Content-Security-Policy in `<head>` only allows `'self'` (plus `script.google.com` for analytics). Fonts, icons and images must be self-hosted or inline. Don't add `<link>` or `<script src>` to other hosts.
- **Stay in one file.** CSS goes in the single `<style>` block; JS in the main `<script>`. Inline `style=""` is only for data-driven values such as `--h` (subject hue) and grid template columns.
- **Old-browser-safe JS.** The script uses `var` and plain functions so it runs on old Android WebViews. Match that style.
- **`localStorage` keys in use:** `tt_saved_roll` (chosen student), `nmims-theme` (`light`/`dark`; absent = follow system), `nmims-palette` (`teal`/`rose`/`slate`/`moss`; absent = Amber), `tt_view_day`/`tt_view_week`, `examsSeen`, `freeSeen`, `tt_love`, `tt_love_days`, recent searches. Don't rename them, or returning users lose their settings.

**Main JS entry points:** `showMainTab(id, btn)` switches destinations; `goMainTab(id)` does the same from code; `openTabFromUrl()` handles deep links; `applySelectedStudent()` / `clearStudent()` set and clear identity; `syncIdentity()`, `openProfile()`, `closeProfile()` handle the avatar and sheet; `toggleOverflow()` / `closeOverflow()` drive the menu; `openThemeDialog()`, `setThemeMode('system'|'light'|'dark')`, `setPalette(id)`, `paletteName()` and `syncThemeUi()` drive themes. The rest: `showPeopleView('classmates'|'subjects'|'free')`, `renderTimetable()`, `renderFoodMenu()`, `renderFacultyTimetable()`, `renderUpNext()`, `rT()`/`rMx()` (rosters, matrix), `rSu()` (subjects table), `renderFreeTogether()`, `renderExams()`, `goExams()`, `openSuggestion()`, `openLove()`, `onDontClick()`, `onInstallClick()`.

---

## 3. Information architecture

```
┌ Top app bar (every screen) ─────────────────────────────────────┐
│ Destination title   [contextual action]   ⋮ overflow   (avatar) │
└──────────────────────────────────────────────────────────────────┘
  Content of the current destination, starting right under the bar
┌ Navigation bar (phones, <600px) / navigation rail (≥600px, left) ┐
│   Today   ·   Classes   ·   Food   ·   Faculty   ·   People      │
└──────────────────────────────────────────────────────────────────┘
```

| Destination | `showMainTab` id | Deep link | Contains |
|---|---|---|---|
| **Today** | `home` | (none) | Up next hero (current/next class, with the class after it), next or current meal, **portal chips: Check attendance (SAP), FMS Portal, Student Portal**, **Exam timetable** chip (only when exams are published), wall of love, Send feedback · Chip in. With no name chosen, the name search shows inline at the top. |
| **Classes** | `tt` | `#tt` | Range segmented buttons (Today / Tomorrow / This week / Next week), day header, agenda cards or grid, exam timetable card, "updated" note. **Cards/Grid switch lives in the top bar** and is only visible on this tab. |
| **Food** | `food` | `#food` | Today / Tomorrow / This week / Next week. A day view lists meals; a week view shows a grid. "This/Next week" map to the mess's alternating `week1`/`week2` menus through `getMenuWeekForDate()`. |
| **Faculty** | `faculty` | `#faculty` | Search, an expandable list of faculty, and a This/Next week grid per person. |
| **People** | `students` | `#students` (`#subjects` opens the Subjects tab) | Primary tabs: **Classmates** (compare with classmates; Trim IV / V / VI / Matrix rosters; each class card has **Copy emails**), **Directory** (search everyone by name, roll or email; copy one email or all shown), **Subjects** (sortable table of every class with rosters), **Free together** (find common free slots). Placement stats sit at the bottom. |

**Top app bar.** The title is set by `showMainTab` from `TAB_TITLES`. **Overflow menu (⋮)**, in this order:
1. Theme (opens the Theme dialog: mode System / Light / Dark, plus colour swatches)
2. Send feedback, Install app (hidden when already installed), Support this app
3. Don't tap this (easter egg)

**Avatar.** Shows the student's initials, or a person icon when no name is chosen. It opens the **profile sheet**: a bottom sheet on phones, a dialog on wider screens. The sheet holds the name search, roll/major/minor, the three portal links and the enrolled subjects.

**Global surfaces:** placement congratulations banner (top, dismissible), offline notice, love/support bottom sheet (occasional), install snackbar (once, auto-hides after 10 s), "Do not click" snackbar, dialogs (Suggestion Box, install guide, "who's busy").

### 3.1 Where things go: placement rules
1. **Five destinations maximum** (M3 limit for navigation bars). A new feature goes *inside* an existing destination, usually as a tab, segment or card. It doesn't get a new destination.
2. **Only the current tab's content goes under the top bar.** Nothing personal (identity, Up next, links) repeats across tabs.
3. **Frequency decides distance.** Daily tasks are one tap away on Today. Weekly tasks get their own destination. Rare tasks (settings, feedback, install, support) go in ⋮. The three college portals sit together on Today (owner's decision; see the decision log), and nowhere else except the profile sheet.
4. **Contextual actions go in the top bar** of their own destination (e.g. Cards/Grid on Classes), never in a global row.
5. **A floating action button (FAB) is only for a screen's single most important action.** No screen currently needs one; don't add one for install, feedback or support.
6. **Seasonal features** (exams) show a chip or card on Today only while they're relevant, and live permanently in their home destination.
7. **Chips must do something.** Purely informational labels use plain text or small coloured markers, not chips that look tappable.
8. **Never write spatial copy** like "the box above" or "below". Name the control instead ("Choose your name").

### 3.2 Main user journeys (in priority order)
| # | Journey | How often | Path |
|---|---|---|---|
| 1 | Where's my next class, which room, who's teaching? | Several times a day | Open app → Today hero |
| 2 | What's in the mess now or next? | Daily | Today meal card → Food |
| 3 | Check attendance / open FMS or the Student Portal | Most days | Today → portal chips |
| 4 | My week / tomorrow | Weekly | Classes → range |
| 5 | When is Prof X free / where? | Occasional | Faculty → search → expand |
| 6 | Who's in my electives / compare with friends | Occasional | People → Classmates |
| 7 | When are my friends and I all free? | Occasional | People → Free together |
| 8 | Exams | Seasonal | Today chip → Classes exam card |
| 9 | Feedback, support, install, theme | Rare | ⋮ menu |

Any change must keep journeys 1–3 working in **one tap or less** from opening the app.

---

## 4. Design system: Material Design 3

The app follows **Material Design 3**, using **M3 Expressive** details where Google's own apps use them (emphasized hero headline, shape morphing on press, Google Sans Flex). Every visual value comes from a token defined at the top of the `<style>` block. **Don't use raw hex colours, px font sizes or ad-hoc shadows in component rules.**

### 4.1 Tokens (in `index.html`, top of `<style>`)
- **Colour:** `--md-sys-color-*` (all M3 roles) and `--md-custom-success|warning|love[-container]`. Light values are on `:root`, dark values on `html[data-theme=dark]`.
- **Type:** `--md-sys-typescale-{display|headline|title|body|label}-{large|medium|small}`, each a `font` shorthand (weight, size/line-height, family). Letter spacing is set per rule.
- **Shape:** `--md-sys-shape-corner-{none 0 | extra-small 4 | small 8 | medium 12 | large 16 | extra-large 28 | full}`.
- **Elevation:** `--md-sys-elevation-level0…5`.
- **Motion:** easings `--md-sys-motion-easing-{standard|emphasized|emphasized-decelerate|emphasized-accelerate}`; durations `short2 100ms`, `short4 200`, `medium2 300`, `medium4 400`, `long2 500`.
- **Category colours:** `--sub-*` (subjects) and `--mk-*` (meal markers), described below.
- **Icons used as CSS masks:** `--i-search|close|check|expand|quote|history|info|wifi-off|heart|heart-fill`, plus `--i-search-img`.
- **Legacy aliases** (`--ink`, `--text`, `--text-muted`, `--accent`, `--surface`, `--accent-bg`) exist only because some JS inline styles use them. Don't use them in new CSS.

### 4.2 Colour: the Amber theme
Generated with Google's `material-color-utilities` (tonal-spot method, seed `#9a6a1f`, warm neutrals at chroma 4, tertiary hue +60°). To change the theme, run `tools/gen-scheme.mjs` and paste the output into the two token blocks. **Never hand-edit a single role.**

| Role | Light | Dark |
|---|---|---|
| `primary` | `#825507` | `#f7bc69` |
| `on-primary` | `#ffffff` | `#452b00` |
| `primary-container` | `#ffddb4` | `#633f00` |
| `on-primary-container` | `#633f00` | `#ffddb4` |
| `secondary-container` | `#fbdebc` | `#56432b` |
| `on-secondary-container` | `#56432b` | `#fbdebc` |
| `tertiary` | `#52643f` | `#b9cda0` |
| `tertiary-container` | `#d4eabb` | `#3b4c29` |
| `error` / `error-container` | `#ba1a1a` / `#ffdad6` | `#ffb4ab` / `#93000a` |
| `surface` | `#fff8f4` | `#17130e` |
| `surface-container-lowest` | `#ffffff` | `#110e09` |
| `surface-container-low` | `#fcf2ea` | `#1f1b16` |
| `surface-container` | `#f6ece4` | `#231f1a` |
| `surface-container-high` | `#f0e6de` | `#2e2924` |
| `surface-container-highest` | `#eae1d9` | `#39342f` |
| `on-surface` | `#1f1b16` | `#eae1d9` |
| `on-surface-variant` | `#4e453b` | `#d2c4b7` |
| `outline` / `outline-variant` | `#807569` / `#d2c4b7` | `#9b8f82` / `#4e453b` |
| `inverse-surface` / `inverse-primary` | `#34302a` / `#f7bc69` | `#eae1d9` / `#825507` |
| custom `success` / container | `#4f6531` / `#d1ecaa` | `#b5cf90` / `#384d1c` |
| custom `warning-container` | `#ffddb7` | `#633f06` |

**Each colour has one job.** Before you use a colour, find its row here. If none fits, the colour probably isn't needed.

| Job | Role | Used for |
|---|---|---|
| Brand / action / "now" | `primary` | Selected tab text, links, text buttons, hero eyebrow ("Your classes"), live/serving dots, progress bars, filled buttons, focus of text fields |
| Selection | `secondary-container` | Nav indicator, selected segment, selected menu row, open faculty row, tonal buttons |
| The current thing | `primary-container` | The meal being served now, avatar background |
| Celebration | `tertiary(-container)` | Placement banner and chips, holidays |
| Layering | `surface` → `surface-container-low` (cards) → `container` (rows) → `high` (glance cards, search bar) → `highest` (inputs inside cards) | Hierarchy without borders |
| Text | `on-surface` (primary), `on-surface-variant` (secondary, metadata, icons) | All text; nothing lighter than `on-surface-variant` |
| Lines | `outline` (segmented and outlined buttons), `outline-variant` (dividers, chip outlines) | |
| Overlays | `inverse-surface` (snackbars), `scrim` at 32% behind sheets and dialogs | |
| Status | `success` (free, "updated"), `warning` (partly busy), `error` (all busy, form errors, "New" badge) | Status only. A nudge or notice is **not** an error. |
| Category | Subject hues (below); meal hues only as 8px dots | |
| Data | `primary` mixed at 15–85% | Overlap matrix |

**Category colours (subjects).** These are perceptually matched OKLCH colours. JS sets only a hue number in `style="--h:N"`, and CSS supplies lightness and chroma:
- container `oklch(var(--sub-cl) var(--sub-cs) var(--h))`
- on-container `oklch(var(--sub-ol) var(--sub-os) var(--h))`
- light-mode values: container L .94 / C .045; on-container L .33 / C .075. Dark mode flips them (L .33 / .92).
- A student's own subjects use `PERSONAL_HUES = [265, 80, 150, 25, 205, 325]`. These are evenly spaced and alternate so that neighbouring subjects differ. Other subjects are spread evenly by index.
- **Never write `hsl()` or hex for subjects.**

**Meal colours** appear only as 8px markers: breakfast 80, lunch 40, snacks 140, dinner 310 (`oklch(var(--mk-l) var(--mk-c) H)`). Meal rows and cards are neutral surfaces.

**Rules**
- Every text/background pair must meet **WCAG AA** (4.5:1 for body text, 3:1 for large text and icons). The generated roles already do; custom combinations must be checked.
- Dark mode is a token swap only. If a component needs a dark-specific override, the component is using the wrong role.
- Hover, focus and pressed states use **state layers**: `color-mix(in srgb, <on-colour> 8% | 10%, <container>)`. Never invent lighter or darker shades by hand.
- **Don't add new hues.** Decorative tints, gradients and glows are out.

### 4.3 Typography
- **Typeface:** Google Sans Flex (variable, OFL), self-hosted. It's used for both brand and plain text; no other fonts.
- **Weights:** 400 (regular) and 500 (medium) only. Headlines and body are 400. Titles and labels are 500. The **hero headline alone is 500** (M3 Expressive "emphasized"). The selected nav label is 700, and grid slot codes are 600 for density. Don't use 300 or 800+.

| Level | Purpose | Style |
|---|---|---|
| Hero | The one key status per screen (Today: next class / "Done for today") | `headline-medium` 28/36 (≥600px: `headline-large` 32/40), weight 500 |
| Section | Screen section headings ("Friday, 4 Dec" in Classes and Food) | `headline-small` 24/32 |
| Top bar / card | Top-bar title, meal hero card, week-view day headers | `title-large` 22/28 |
| Dialog / sheet title | | `headline-small` 24 (sheets: `title-large`) |
| Item | Subject in agenda, meal name, roster-card title, Free Together / exam titles | `title-medium` 16/24 · 500 |
| Table item | Class name in tables, agenda time, menu group header | `title-small` 14/20 · 500 |
| List row | Faculty names, student rows, menu items | `body-large` 16/24 |
| Read content | Menu text (cards), time · room · faculty in hero | `body-large` 16/24 |
| Supporting | Second lines, descriptions, dense menu grid | `body-medium` 14/20, `on-surface-variant` |
| Metadata | Counts, roll numbers, chips in dense places | `label-medium` 12/16 |
| Fine print | Timestamps, footnotes, placement stats | `body-small` 12/16 |
| Controls | Buttons, chips, segments, menu items | `label-large` 14/20 · 500 |
| Tabs | | `title-small` 14 · 500 |
| Nav labels | | `label-medium` 12 (active 700) |
| Badges | "New", "Serving now" | `label-small` 11 / `label-medium` 12 |

Nothing smaller than 11px, and only badges and dense grid details go that small. Use sentence case everywhere. No ALL CAPS, except the weekday abbreviations in grids.

### 4.4 Shape, elevation, motion
- **Corners:** hero cards 28 (they morph to 16 when pressed), content cards 16, inner rows and items 4 with 16 on the outer ends of a group (M3 Expressive grouped lists), dialogs and sheets 28, menus 16, chips 8, inputs: search bars full / text fields 4, buttons full, snackbars 4.
- **Elevation:** only on floating things. Menus are level 2; dialogs, snackbars and sheets level 3 (sheets level 1 on phones). Cards are flat and get their hierarchy from surface colour.
- **Motion:** content entering uses emphasized-decelerate at 300–500 ms; exits use emphasized-accelerate at 200 ms; state changes use standard at 200 ms. Lists stagger by 40 ms. Everything collapses under `prefers-reduced-motion`.

### 4.5 Components (CSS class → M3 component)
| UI | Class / id | M3 component and spec |
|---|---|---|
| Top bar | `.top-bar`, `#appTitle` | Small top app bar, 64dp; `surface` turning to `surface-container` on scroll |
| Overflow | `#overflowBtn`, `.menu`, `.menu-item` | Icon button plus menu; 48dp items, selected item = `secondary-container` |
| Avatar | `.avatar-btn` | 32dp avatar inside a 48dp target, `primary-container` |
| Navigation | `#mainNav .pill` | Navigation bar (80dp, 64×32 pill indicator) below 600px; navigation rail (80dp wide, 56×32 indicator) from 600px. Outlined icons, filled icon when active. |
| Profile | `.id-bar` in `body.profile-open` | Bottom sheet on phones (drag handle, top corners 28) / basic dialog from 600px |
| Name search | `#studentSelect` | Search bar, 56dp, full radius, `surface-container-high` |
| Other searches | `.si` | Search bar, 48dp |
| Suggestions | `.sd` | Menu / docked search results, 56dp two-line items |
| Ranges / sorts | `.pill-group:not(#mainNav)`, `.fac-seg`, `.love-by` | Segmented buttons, 40dp; check icon on the selected segment from 600px |
| View switch | `.tt-view-toggle` | Icon segmented buttons in the top bar |
| Person details | `#personOverlay`, `openPerson(name)` | Basic dialog: avatar, name, roll · major · minor, email row with tonal **Copy**, subject chips, **Send email** text button. Every roster name (`[data-person]`) opens it. |
| Directory | `.dir-row`, `.dir-main`, `.dir-copy`, `renderDirectory()` | Three-line list item: 40dp avatar, name, roll · major, email, trailing copy icon button |
| Snackbar | `#snackbar`, `showSnack(msg)` | Short confirmations ("Email copied", "38 emails copied") |
| Theme dialog | `#themeOverlay`, `.th-mode`, `.sw-btn`/`.sw` | Basic dialog; segmented buttons for mode; swatch radio group (48dp circles that morph to a rounded square when selected, with a check) |
| Sub-pages | `.ptabs` (People), `#mainTabs` (trims), `.exam-tabs` | Primary tabs (People); secondary tabs (inside cards) |
| Hero | `.un-tile` | Large card, `surface-container-high`; category colour only in `.un-code` |
| Cards | `.card`, `.fm-single`, `.tt-ag-day`, `.exam-card`, `.free-card` | Filled card on `surface-container-low`, radius 16 |
| Lists | `.fac-item`, `.tt-ag-card`, `.fm-meal`, `.si2`, `.sd-item` | M3 lists; grouped rows 4dp with 16dp ends |
| Chips | `.assist-chip`, `.id-att-btn` (assist), `.bdg` / `.free-chip` (input), `.id-chip.subj` (label with colour dot) | 32dp, radius 8 |
| Buttons | `.un-cta`, `.sf-submit`, `.love-btn` (filled); `.love-btn.ghost` (tonal); `.text-btn`, `.sf-btn-pill`, `.love-link` (text); `.pill`, `.love-app-btn` (outlined) | 40dp, full radius |
| Icon buttons | `.icon-btn`, `.sf-x`, `.rt-btn`… | 40dp visual, 48dp target |
| Dialogs | `.sf-modal`, `.inst-modal` | Basic dialog, `surface-container-high`, radius 28, headline-small title |
| Snackbars | `.dntc-toast`, `.inst-btn` | `inverse-surface`; the action uses `inverse-primary` |
| Banner | `.celeb` | `tertiary-container` |
| Tables | `.st`, `.mt`, `.exam-table`, `.tt-grid` | Data table: label-large headers, 56dp rows, `outline-variant` dividers |
| Progress | `.un-progress`, `.bb`/`.bf` | Linear progress: `primary` on a primary-tinted track |
| Badge | `.exam-badge` | Large badge, `error` |

### 4.7 Multiple colour themes (how to add them)
The app ships **five palettes** (table below; Amber is the default). Add, change or remove palettes **this way only**:

1. **A palette is only a set of colour tokens.** It may change `--md-sys-color-*` and `--md-custom-*` and nothing else. Type, shape, elevation, motion, layout, icons and the category colours (`--sub-*`, `--mk-*`) are shared by every palette.
2. **Generate every palette** with `tools/gen-scheme.mjs` (tonal-spot method, warm or neutral surfaces at chroma about 4). Never pick role colours by hand. Check WCAG AA for `primary`/`surface`, `on-primary`/`primary`, `on-surface-variant`/`surface-container-high`, `on-secondary-container`/`secondary-container`, in both light and dark.
3. **Token blocks:** the default palette stays on `:root` and `html[data-theme=dark]`. Each extra palette adds exactly two blocks:
   ```css
   html[data-palette=teal]{ /* light roles */ }
   html[data-palette=teal][data-theme=dark]{ /* dark roles */ }
   ```
   No component rule may mention a palette name. If a component looks wrong in one palette, the component is using the wrong role.
4. **State:** store the choice in `localStorage` key **`nmims-palette`** (absent = default). Apply it in the inline `<head>` script **before first paint**, next to `data-theme`, so there is no flash. Keep light/dark (`nmims-theme`) independent of the palette.
5. **`<meta name="theme-color">`** must follow the active palette and mode. Read `--md-sys-color-surface` with `getComputedStyle` rather than using hard-coded hex values.
6. **Where the user picks it:** ⋮ → **Theme** opens a basic dialog (`#themeOverlay`). It has a **Mode** segmented button (System / Light / Dark) and a **Colour** radio group of swatches (`.sw-btn`, `role="radio"`, arrow keys move between them). The palette list lives in two places, `PALETTES` in the `<head>` script and the swatch buttons in the dialog, and they must stay in the same order with the default first. Don't add a destination, a FAB or a footer control for it.
7. **The manifest** keeps the default palette's colours (it can't change at runtime).
8. **Update this file in the same commit:** add each palette to the table below, add a row to the decision log, and keep the §4.2 role table describing the default palette.
9. **How the picker should feel** (the product brief for this feature is already decided):
   - **Few, curated options: 4–6 palettes**, each distinct in hue and each passing AA. Give them friendly one-word names ("Amber", "Teal", "Rose", "Slate"…), not hex codes or "Theme 2". The default is listed first.
   - **Shown as swatches**, like Android's "Wallpaper & style": a 48dp circle split into the palette's primary, secondary-container and tertiary, with a check mark on the current one. The name sits under or beside the circle.
   - **The change is instant, and it is the preview.** Tapping a swatch applies the palette immediately, with a 200ms `standard` cross-fade of colours (`transition: background-color, color`) and no reload. There's no separate Save or Apply button.
   - **Light/dark stays separate**, under "Theme". Changing the palette never changes the mode.
   - **Quiet.** The app never asks users to pick a palette on first run, and never shows a "try themes!" banner or a badge. Students find it in ⋮.
   - **Remembered per device** (`nmims-palette`). Log a `trackAnalytics` event `palette:<name>` so the owner can see which ones are used and cut the unpopular ones.
   - **Everything else stays fixed:** subject and meal colours, status colours and error red are the same in every palette, so meaning never changes with taste.

| Palette | `data-palette` | Generator command | Status |
|---|---|---|---|
| Amber (default) | none (`:root`) | `node /tmp/g.mjs '#9a6a1f' 40 '#9a6a1f' 4 24` | Shipped |
| Teal | `teal` | `node /tmp/g.mjs '#006a60' 36 '#006a60' 4 24` | Shipped |
| Rose | `rose` | `node /tmp/g.mjs '#a8485f' 40 '#a8485f' 4 24` | Shipped |
| Slate | `slate` | `node /tmp/g.mjs '#3d5f9a' 36 '#3d5f9a' 4 24` | Shipped |
| Moss | `moss` | `node /tmp/g.mjs '#56702a' 36 '#56702a' 4 24` | Shipped |

All five pass WCAG AA on the §4.7 pairs, with a minimum of 5.2:1 in light mode and 7.2:1 in dark. In the CSS, each palette's blocks sit right after `html[data-theme=light]{…}`, followed by the swatch colours (`.sw[data-p=…]{--s1 primary; --s2 secondary-container; --s3 tertiary}`) for light and dark. A palette change cross-fades through `html.theme-fade` (200ms, `standard`; skipped under reduced motion). To add a palette: generate it, add its two token blocks and two swatch rules, add its id to `PALETTES` and its swatch button to the dialog, check contrast, and add a row here.

### 4.8 Layout
- **Breakpoints:** compact `<600px` (navigation bar, 16px margins); medium `≥600px` (rail, 24px margins); expanded `≥840px` (Up next becomes two columns). JS uses `(max-width:599px)` for the same split.
- **Content width:** max 1040px (1120px from 1240px). Vertical gap between blocks: 16px (20px from 600px).
- **Touch targets:** at least 48×48dp. Visually smaller controls get an invisible hit area.
- **Icons:** Material Symbols **Rounded**, weight 400, inlined as `<svg class="msi" viewBox="0 -960 960 960"><path d="…"/></svg>`. Copy the path data from the `@material-symbols/svg-400/rounded/<name>.svg` npm package or from fonts.google.com/icons. Use 24px normally and 18px inside chips and buttons. Don't use icon fonts or other icon sets.

---

## 5. Content and copy
- Sentence case, short and direct. Write "Choose your name" rather than "Please select your name from the list".
- Times use the en dash and no spaces (`8:00–9:30`). Dates read "Friday, 4 Dec". Use IST throughout.
- Buttons say what they do ("Check attendance", "Install", "Send feedback").
- No spatial references ("above", "below", "on the left").
- Keep the batch's in-jokes (Up next sign-offs, "Do not click" quotes) out of primary actions.

## 6. Accessibility
- Contrast as in §4.2. Focus is always visible (3px `secondary` outline with 2px offset); never remove it without a replacement.
- Every icon-only button has an `aria-label`. Menus use `role="menu"`/`menuitem`/`menuitemradio` with `aria-checked`. Tabs use `role="tab"` and `aria-selected`. Dialogs and sheets set `aria-modal` or are closable with Escape.
- Respect `prefers-reduced-motion`.
- Phone inputs are at least 16px so iOS doesn't zoom on focus.

---

## 7. How to make a change

1. **Work on the staging repo** (`nmims-class-schedule-staging`), then run "Promote to Production" (see `GITHUB_FLOW.md`). Don't hand-edit production unless it's urgent.
2. **Find the right place:** the placement rules (§3.1), colour job (§4.2), type level (§4.3) and component (§4.5). Reuse existing classes before adding new ones.
3. **Edit `index.html` directly.** CSS goes in the `<style>` block next to its component section; JS goes in the main script in the same style.
4. **Check before committing:**
   - [ ] Phone (412px) and desktop (1280px), light and dark, on every destination you touched
   - [ ] First run (clear `localStorage`: no name chosen) and with a name chosen
   - [ ] Deep links `#tt`, `#food`, `#faculty`, `#students`, `#subjects`
   - [ ] No console errors. The script still parses (for example `node -e "new Function(<script contents>)"`).
   - [ ] The data markers in §2 are untouched; `extract.py` can still run
   - [ ] Contrast, 48dp targets, keyboard focus, reduced motion
   - [ ] New feature: the product brief (§0) was approved and the build matches it
   - [ ] If the change touched any design-system or structural decision: `AGENTS.md` is updated in this commit (sections, tables, decision log)
   - [ ] If palettes exist: every palette checked in light and dark
5. **Commit messages:** an imperative subject line, then the why. One logical change per commit.

## 8. Do and don't (quick reference)
**Do**
- Use tokens for every colour, type style, corner, shadow and easing.
- Put new features inside an existing destination.
- Put rare actions in ⋮.
- Make category colour a small marker and state colour `primary`/`secondary-container`.
- Keep Today answering journeys 1–3 above the fold.

**Don't**
- Add a sixth destination.
- Add a FAB.
- Repeat personal blocks on every tab.
- Use gradients, glows or decorative tints.
- Use `hsl()` or hex in component CSS.
- Use error colours for things that aren't errors.
- Load anything from another host.
- Rename the data markers or `localStorage` keys.
- Use weights other than 400/500 except where §4.3 says so.

## 9. Decision log
| Decision | Why |
|---|---|
| Material 3 with Google Sans Flex and Material Symbols | It should feel native to students on Android. Everything is self-hosted for the CSP. |
| Amber theme (seed `#9a6a1f`), warm neutrals | A warm, friendly identity that still reads as a Google app. Earlier candidates were brown, clay/Claude, Google Blue, terracotta, rose and olive. |
| Neutral glance cards on Today; category colours as markers | Colour signals meaning, and the hero shouldn't compete with the meal card. |
| Subjects in OKLCH with evenly spaced hues | The old HSL hues didn't look equally bright and had near-duplicates (two blues, two reds). |
| Identity behind the avatar | It's set once, so it shouldn't take two-thirds of every screen. |
| Five destinations; Subjects and Free together inside People | M3 navigation limit; both are about classmates. |
| Food "This/Next week" | Students think in dates, not the mess's Week 1/Week 2 cycle. |
| Theme: System / Light / Dark in ⋮ | The old toggle had no way back to following the phone's own setting. |
| Multiple palettes follow §4.7 | Palettes are token sets only, so every screen stays consistent and dark mode keeps working. |
| College emails in People (Directory, person sheet, Copy emails) | Owner's call. The site is public, so **only `@nmims.in` addresses are published**. `extract.py` drops personal addresses (Gmail etc.) at build time, and the UI never shows a non-college address. Copy actions log counts only, never addresses. |
| Redundancy check for the email feature | "Compare with classmates" keeps its own searchable student list, which overlaps with Directory search. It stays for now because it serves a different job (picking people to highlight); merging is proposed (an "Add to compare" action in the person sheet) pending the owner. |
| All three portals on Today, not in ⋮ | Owner's call: students use FMS and the Student Portal often enough that they belong next to Attendance. They're grouped as one row of assist chips so they read as a single "college links" set. |
| Five palettes in a Theme dialog (mode + colour together) | More than four options don't fit a menu group; combining mode and colour mirrors Android's "Wallpaper & style". Subject, meal and status colours stay fixed so they keep their meaning. |
| Install as a one-time snackbar | A FAB is reserved for a screen's main action. |
