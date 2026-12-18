# NMIMS Class Companion: product and design guide

This file is for any person or AI assistant (ChatGPT, Claude, Gemini, Copilot, Cursor, Codex…) making changes to this repo. Read all of it before you change anything. It records what the product is, who it's for, how the code is put together, and the design rules the product team follows. **When a request conflicts with this guide, follow the guide and point out the conflict. If the owner then confirms the change, update this file in the same commit.**

**Keep this guide true.** Any change that adds or alters a destination, a token, a colour job, a type level, a component, a `localStorage` key, a deep link or a user-facing setting must update the matching section of this file **in the same commit**. Code and guide must never disagree; if they do, fix whichever is wrong before doing anything else.

---

## 0. How the product team thinks and works (read before writing any code)

You are acting as the product manager, designer and engineer of a Google app team, all at once. Requests from the owner describe a **need**, not a finished spec. Your job is to make sure the app gets better for students, not just bigger. Everything below applies to every request, **whether or not the owner mentions it**. Raising these points without being asked is part of the job.

### 0.1 Mindset
1. **Start from the student, not the feature.** Ask which student, in which moment (walking to class, in the mess queue, late at night), on what device and network, is trying to get what done. Tie every change to a critical user journey (§3.2).
2. **Every addition has a cost.** It costs screen space, attention, page weight, maintenance and one more thing to learn. A feature has to earn its place. Removing or merging things is product work too.
3. **One way to do one thing.** When something new overlaps something old, merge or remove. Don't keep both "just in case".
4. **Defaults decide the experience.** Most students never change a setting, so the default has to be right on its own.
5. **Respect attention.** No nags, promotional badges, fake urgency or dark patterns. The "chip in" prompt stays occasional, honest and easy to dismiss.
6. **Private by default.** The site is public on the internet. Publish only what a journey needs and nothing more (§7).
7. **Built for real conditions.** Mid-range Android phones, patchy mobile data, data costs, and students in a hurry (§8). Fast and offline-tolerant beats clever.
8. **Accessible to everyone** (§6), in light and dark, phone and desktop.
9. **Correct and trustworthy.** Wrong timetable data is worse than none. Show how fresh the data is, and never guess silently.
10. **Familiar beats novel.** Follow Material 3 and Google app conventions (§4) so nothing needs explaining.
11. **Launch small, learn, iterate.** Ship the smallest complete version, measure it (§9), then improve it or remove it.
12. **Know which doors are one-way.** Some decisions are hard to undo: publishing data (it stays in git history and caches), changing URLs or deep links, renaming `localStorage` keys, deleting data, or changing what the bot generates. These need explicit owner approval and a note in the decision log. Reversible UI changes can move faster.

### 0.2 How a request flows
1. **Triage.**
   - **Small fix** (typo, bug, style glitch, data correction): do it, then run the launch checklist (§10).
   - **Change to something that exists** (move, restyle, rename, behaviour): check it against §3 and §4 and the second-order questions (0.4), state the result in a few lines, then do it.
   - **New feature, setting or data:** write a brief (0.3) and **wait for the owner's approval**. The only exception is when the owner explicitly says to skip it.
2. **Understand.** Restate the need in one line and name the journey. If the real need is unclear, ask one question rather than guessing.
3. **Frame success** with Goals → Signals → Metrics (§9).
4. **Explore at least two options**, always including "smaller" and "don't build it". Recommend one.
5. **Run the second-order review (0.4).** This is where most product mistakes are caught.
6. **Get approval, then build the smallest complete version**, with every state (§10), its tracking (§9.4) and the guide updated in the same commit.
7. **Launch** by pushing to `main` (`GITHUB_FLOW.md`). Test locally or on a branch first.
8. **Measure and prune.** Check the metric after real use. Improve it, or propose removing it (§9.3).

### 0.3 Product brief template
Keep it to about 20–30 lines and fill in every heading. Write "none" rather than skipping one.
1. **Problem and journey.** Who, in what moment, how often, and which CUJ (§3.2), or which new CUJ, with its success bar.
2. **Success.** Goal → Signal → Metric, and the analytics event name(s) (§9.4 decides which). Include what would make us remove it.
3. **Options.** At least two, including smaller and "don't build". Recommend one and say why.
4. **Scope.** What ships now, what comes later, and what we're deliberately not doing.
5. **Placement.** The §3.1 rules applied in order, and what it pushes down or displaces.
6. **Design.**
   - The M3 component (§4.5) and why.
   - Every state: first run, no name chosen, empty, loading, error, offline, long or many items, and seasonal states (holiday, exams, term start and end).
   - Copy (§5), motion, phone and desktop, light and dark, and every palette.
7. **Second-order effects (0.4).** What becomes redundant (remove / merge / keep + reason), what could break, who else is affected, and whether it's reversible.
8. **Privacy and data (§7).** New data published or collected, who can see it, and data minimisation.
9. **Performance and reliability (§8).** Bytes added, effect on load time, offline behaviour, and its dependence on the bot or data.
10. **Accessibility (§6).**
11. **Risks and rollback.** What could go wrong and how to undo it.
12. **Guide changes.** Which sections of this file change.

### 0.4 Second-order review: ask every time
- **Redundancy:** What does this duplicate or make unnecessary (screens, controls, links, settings, data)? Propose remove, merge, or keep with a reason. The default is remove or merge.
- **Breakage:** Which CUJs, deep links, `localStorage` keys, saved habits, bot outputs (`extract.py`) or other features could this break? Walk every CUJ afterwards.
- **People affected:** Students who aren't the requester (their data, their screen space), faculty, the mess, the timetable office, and the owner's maintenance time.
- **Privacy:** Does it publish or collect anything new about a person? If yes, §7 applies and the owner must approve.
- **Performance:** Does it add bytes, requests or main-thread work on load?
- **Consistency:** Is there already a pattern for this in the app or in M3? Use it rather than inventing one.
- **Reversibility:** One-way door or two-way door (0.1 #12)?
- **Opportunity cost:** Is there a more valuable thing to fix first (§13 open issues)?
- **Tracking:** What would tell us this works, or that nobody uses it? Add that event now (§9.4), not later.

### 0.5 Proactive duties
Even when a request is narrow, **flag anything you notice** that breaks these principles: privacy exposures, broken journeys, data errors, redundancy, inconsistency or performance regressions. Put it in one or two lines at the end of your reply, and add it to §13 if it isn't fixed now. Never fix something outside the request silently: raise it, recommend, and let the owner decide.

### 0.6 Decision rights and pushback
The owner decides. You recommend, plainly, with the trade-off. If a request conflicts with this guide, say so, propose a better version, and build what the owner confirms. Record the exception in the decision log (§12). Never quietly water down a request, and never quietly expand it.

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
| `.github/workflows/` | `check-timetable.yml` (bot rebuild), `deploy-pages.yml`, Apps Script deploys. |
| `tools/gen-scheme.mjs` | Generates the colour tokens (see §4.6). |
| `GITHUB_FLOW.md`, `SETUP.md` | Repo and deployment flow. **Edit on `main`; the staging repo is retired.** |

**Hard rules for the code**
- **Never touch the data markers.** `extract.py` finds `/* DATA_INSERT_HERE */`, `var STUDENTS = `, `var CLASSES = `, `var SUBJECTS = ` and `var MX = ` inside `index.html` and replaces the data between them. Renaming, moving or wrapping them breaks the hourly bot.
- **No build step, no frameworks, no CDNs.** The Content-Security-Policy in `<head>` only allows `'self'` (plus `script.google.com` for analytics). Fonts, icons and images must be self-hosted or inline. Don't add `<link>` or `<script src>` to other hosts.
- **Stay in one file.** CSS goes in the single `<style>` block; JS in the main `<script>`. Inline `style=""` is only for data-driven values such as `--h` (subject hue) and grid template columns.
- **Old-browser-safe JS.** The script uses `var` and plain functions so it runs on old Android WebViews. Match that style.
- **`localStorage` keys in use:** `tt_saved_roll` (chosen student), `nmims-theme` (`light`/`dark`; absent = follow system), `nmims-palette` (`teal`/`rose`/`slate`/`moss`; absent = Amber), `tt_view_day`/`tt_view_week`, `examsSeen`, `freeSeen`, `tt_love`, `tt_love_days`, `tt_device` (anonymous device id for analytics), `tt_open_last` (last day the app was opened), recent searches. Don't rename them, or returning users lose their settings.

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
| **Today** | `home` | (none) | Congrats card (recent placements, top, dismissible: people with avatars and tappable names, Congratulate with counts; the placed student sees "You did it" with Share), Up next hero (current/next class, with the class after it), next or current meal, **"Search a friend's timetable" bar** (opens Classes with the person search ready), **portal chips: Check attendance (SAP), FMS Portal, Student Portal**, **Exam timetable** chip (only when exams are published), wall of love, Send feedback · Chip in. With no name chosen, the name search shows inline at the top. **Fits one phone screen** (phones under 600px wide and at least 600px tall): the class card keeps its size, the meal card takes the spare room (menu snaps to whole lines and fades into "Full menu"), and search + portals sit just above the nav. When room runs short: menu shrinks to one line, then chai drops below the fold, then the page scrolls as before. The review wall shows on Today only when it fits. Chips read Attendance · FMS · Student · Exams on every phone under 600px wide (full names in `aria-label`). An empty Up next card leaves no gap. `layoutToday()` does this. |
| **Classes** | `tt` | `#tt` (`#free` opens Free together, `#exams` opens Exams) | **Person chip** (whose timetable or exams: you by default; search anyone; "Back to my timetable" / "Back to my exams"), **Timetable / Exams / Free together** switch (Exams only while exams are published). Timetable: range buttons (Today / Tomorrow / This week / Next week), day header, agenda cards or grid, "updated" note, and "Compare free time with X" while viewing someone. Exams: the exam table (Full Schedule / Yours or the friend's name), always open; with no name chosen it opens on Full Schedule. Free together: you plus friends, ranges, free-time grid. **Cards/Grid switch lives in the top bar**, only on this tab's Timetable view. |
| **Food** | `food` | `#food` | Today / Tomorrow / This week / Next week. A day view lists meals; a week view shows a grid. "This/Next week" map to the mess's alternating `week1`/`week2` menus through `getMenuWeekForDate()`. |
| **Faculty** | `faculty` | `#faculty` | Search, an expandable list of faculty, and a This/Next week grid per person. |
| **People** | `students` | `#students` (`#subjects` opens the Subjects tab) | Primary tabs: **Classmates** (compare with classmates; Trim IV / V / VI / Matrix rosters; each class card has **Copy emails**), **Directory** (search everyone by name, roll or email; copy one email or all shown), **Subjects** (sortable table of every class with rosters). Placement stats sit at the bottom. Free together moved to Classes (decision log). The person sheet has **View timetable**. |

**Top app bar.** The title is set by `showMainTab` from `TAB_TITLES`. **Overflow menu (⋮)**, in this order:
1. Theme (opens the Theme dialog: mode System / Light / Dark, plus colour swatches)
2. Send feedback, Install app (hidden when already installed), Support this app
3. Don't tap this (easter egg)

**Avatar.** Shows the student's initials, or a person icon when no name is chosen. It opens the **profile sheet**: a bottom sheet on phones, a dialog on wider screens. The sheet holds the name search, roll/major/minor, any badge (SPC, Maker), a copy row for "Name (Roll)" and the enrolled subjects. The portal links live only on Today.

**Razorpay on the support sheet:** `LOVE_RZP` in `index.html` holds a Razorpay payment page URL (the student enters the amount). When set, the pay step shows one filled "Buy a chai" button with the line "You choose the amount. Any UPI app works."; empty leaves the step blank. It is a plain link opening a new tab: no checkout script, no backend and no secret key in the repo.

**Global surfaces:** offline notice, love/support bottom sheet (occasional), install snackbar (once, auto-hides after 10 s), "Do not click" snackbar, dialogs (Suggestion Box, install guide, "who's busy").

**You vs. viewing.** `selectedStudent` is *you*: set once in the profile sheet and saved (`tt_saved_roll`). It drives Today, Free together's "You" and analytics attribution. `viewStudent` is whose timetable Classes shows. It is **never saved**: a refresh, choosing your name again, or "Back to my timetable" returns to yours. Classes and its exam card read `ttWho()` (`viewStudent || selectedStudent`). Nothing else may read `viewStudent`.

**Everyone's classes.** `ttAll` (the **Everyone's** chip beside the person chip, Timetable view only, hidden while viewing someone else) shows every class with yours highlighted. Like `viewStudent` it is **never saved**: a refresh, opening Classes from Today, or changing whose timetable you see returns to your own classes.

### 3.1 Where things go: placement rules
1. **Five destinations maximum** (M3 limit for navigation bars). A new feature goes *inside* an existing destination, usually as a tab, segment or card. It doesn't get a new destination.
2. **Only the current tab's content goes under the top bar.** Nothing personal (identity, Up next, links) repeats across tabs.
3. **Frequency decides distance.** Daily tasks are one tap away on Today. Weekly tasks get their own destination. Rare tasks (settings, feedback, install, support) go in ⋮. The three college portals sit together on Today (owner's decision; see the decision log), and nowhere else except the profile sheet.
4. **Contextual actions go in the top bar** of their own destination (e.g. Cards/Grid on Classes), never in a global row.
5. **A floating action button (FAB) is only for a screen's single most important action.** No screen currently needs one; don't add one for install, feedback or support.
6. **Seasonal features** (exams) show a chip or card on Today only while they're relevant, and live permanently in their home destination.
7. **Chips must do something.** Purely informational labels use plain text or small coloured markers, not chips that look tappable.
8. **Never write spatial copy** like "the box above" or "below". Name the control instead ("Choose your name").

### 3.2 Critical user journeys (CUJs)
Every change is checked against these. "Taps" counts from opening the app with a name already chosen. Walk all of them on a phone after any structural change.

| # | CUJ | How often | Path | Success bar |
|---|---|---|---|---|
| 1 | Where's my next class: time, room, faculty? | Several times a day | Open → Today hero | **0 taps**. Visible above the fold. Works offline from cache. |
| 2 | What's in the mess now or next? | Daily | Today meal card → Food | **0 taps** for the next meal, **1** for the full day |
| 3 | Check attendance / open FMS or Student Portal | Most days | Today → portal chips | **1 tap** |
| 4 | Tomorrow / my week | Weekly | Classes → range | **1–2 taps** |
| 5 | When is Prof X busy, and where? | Occasional | Faculty → search → expand | **2 taps** + typing |
| 6 | Who's in my electives? | Occasional | People → Classmates | **1 tap** |
| 7 | Get a classmate's email / a whole class's emails | Occasional | People → Directory → search → copy, or a roster → Copy emails | **2 taps** + typing |
| 8 | When are my friends and I all free? | Often, usually while checking my own week | Classes → Free together (or "Compare free time with X" while viewing them) | **1 tap** from Classes |
| 9 | Exams | Seasonal | Today exam chip → Classes, Exams view (always your own) | **1 tap** while exams are published |
| 10 | First run: find my name | Once | Today search → pick | **1 search** and works without instructions |
| 11 | Theme, feedback, install, support | Rare | ⋮ | **2 taps** |
| 12 | What does my friend have today / this week? | Often | Today → "Search a friend's timetable" (or Classes → person chip) → type → pick; or a person sheet → View timetable | **2 taps** + typing; one tap back to mine; never changes who I am |
| 13 | What's on for the whole batch today / this week? | Occasional | Classes → **Everyone's** chip | **1 tap** from Classes; one tap back; never changes who I am |

Any change must keep CUJs 1–3 at their success bar. A change that worsens any bar needs the owner's approval and a decision-log entry.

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
- **Weights:** 400 (regular) and 500 (medium) only. Headlines and body are 400. Titles and labels are 500. The **hero headline alone is 500** (M3 Expressive "emphasized"). The selected nav label is 700, grid slot codes are 600 for density, and short emphasis inside running text (`<b>`, search-match highlight) may use 700. Don't use 300 or 800+.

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
| Top bar | `.top-bar`, `#appTitle`, `titleHtml()` | Small top app bar, 64dp; `surface` turning to `surface-container` on scroll. Title `title-large` 400. On Today with a name chosen: first name plus label chips (SPC, placed), `label-medium` 500, 24dp, radius 8. From 840px Today adds the M3 Expressive subtitle: greeting as the title, one remark as the subtitle in `label-medium`, `on-surface-variant`. From 840px the bar is 96dp with 34dp top padding so its content lines up with the nav rail's first item (44dp down); phones keep 64dp. |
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
| Everyone's classes (Classes) | `.all-chip`, `#ttAllChip`, `toggleTtAll()` | Filter chip, 32dp, radius 8; selected = `secondary-container` with a leading check, `aria-pressed`. In this view your classes keep their subject colour plus "You" (cards) or a 2px ring (grid), `.own`; the rest are neutral `surface-container-high`, `.rest`. Never dim them with opacity (contrast) |
| Buttons | `.un-cta`, `.sf-submit`, `.love-btn` (filled); `.love-btn.ghost` (tonal); `.text-btn`, `.sf-btn-pill`, `.love-link` (text); `.pill`, `.love-app-btn` (outlined) | 40dp, full radius |
| Icon buttons | `.icon-btn`, `.sf-x`, `.rt-btn`… | 40dp visual, 48dp target |
| Dialogs | `.sf-modal`, `.inst-modal` | Basic dialog, `surface-container-high`, radius 28, headline-small title |
| Snackbars | `.dntc-toast`, `.inst-btn` | `inverse-surface`; the action uses `inverse-primary` |
| Congrats card (Today) | `.congrats` | `tertiary-container` |
| Founder badge (pill, profile chip, name mark) | `.hd-fd`, `.fd-chip`, `.spc-seal.fd` | `primary` / `primary-container` (SPC is tertiary) |
| Office-bearer tags (pill, chip, name mark) | `.hd-role`, `.role-chip`, `.role-mark` | `secondary-container`; mark `secondary` (own highlighted name: text colour) |
| Tables | `.st`, `.mt`, `.exam-table`, `.tt-grid` | Data table: label-large headers, 56dp rows, `outline-variant` dividers |
| Progress | `.un-progress`, `.bb`/`.bf` | Linear progress: `primary` on a primary-tinted track |
| Badge | `.exam-badge` | Large badge, `error` |

### 4.6 Multiple colour themes (how to add them)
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

All five pass WCAG AA on the §4.6 pairs, with a minimum of 5.2:1 in light mode and 7.2:1 in dark. In the CSS, each palette's blocks sit right after `html[data-theme=light]{…}`, followed by the swatch colours (`.sw[data-p=…]{--s1 primary; --s2 secondary-container; --s3 tertiary}`) for light and dark. A palette change cross-fades through `html.theme-fade` (200ms, `standard`; skipped under reduced motion). To add a palette: generate it, add its two token blocks and two swatch rules, add its id to `PALETTES` and its swatch button to the dialog, check contrast, and add a row here.

### 4.7 Layout
- **Breakpoints:** compact `<600px` (navigation bar, 16px margins); medium `≥600px` (rail, 24px margins); expanded `≥840px` (Up next becomes two columns). JS uses `(max-width:599px)` for the same split.
- **Content width:** max 1040px (1120px from 1240px). Vertical gap between blocks: 16px (20px from 600px).
- **Touch targets:** at least 48×48dp. Visually smaller controls get an invisible hit area.
- **Icons:** Material Symbols **Rounded**, weight 400, inlined as `<svg class="msi" viewBox="0 -960 960 960"><path d="…"/></svg>`. Copy the path data from the `@material-symbols/svg-400/rounded/<name>.svg` npm package or from fonts.google.com/icons. Use 24px normally and 18px inside chips and buttons. Don't use icon fonts or other icon sets.

---

## 5. Content and copy
- Sentence case, short and direct. Write "Choose your name" rather than "Please select your name from the list". Proper names keep their capitals (FMS Portal, Student Portal, Trim IV).
- Buttons say what they do ("Check attendance", "Install", "Send feedback").
- No spatial references ("above", "below", "top right"). Name the control instead.
- Keep the batch's in-jokes (Up next sign-offs, "Don't tap this" quotes, the support flow) out of primary actions. The class card on Today may show a sign-off line, but never an ask.
- The voice is Ronny's. Say "Ronny reads every one", not "we".
- Empty states say what's empty and how to fix it: "No one matches 'xyz'. Try part of the name or a roll number."

### 5.1 Glossary: one name for each thing
| Use | Not | Notes |
|---|---|---|
| **Choose your name** | Find / search / pick / select your name, select a student, select yourself | The one phrase for identifying yourself, in prompts, buttons and empty states |
| **Everyone's** (classes), **My timetable** | All classes | "All classes" could mean either |
| **class / classes** | session(s), lecture(s) | Counts: "1 class", "8 classes", "No classes" |
| **classmates** | people, students | Use "students" only in placement stats ("81 of 145 students placed") |
| **Send feedback** | Suggestion Box, Send | Menu item, dialog title and button |
| **Install the app** | Add to Home Screen (as our title) | Quote the browser's own menu names inside steps |
| **No college email** | No college email on file | |
| **Free together**, **End-term exams** | Free Together, End Term Exam Timetable | Sentence case |
| **tap** | click | It's a phone app |
| Destination names | Timetable, Food Menu, Faculty Timetable | Headings use the nav labels: Today, Classes, Food, Faculty, People |

### 5.2 Dates, times and codes
- **Dates:** "Friday, 4 Dec". Week ranges: "30 Nov–6 Dec", or "1–7 Dec" in one month. IST throughout.
- **Times:** en dash, no spaces, no leading zero, lowercase am/pm: `8:00–9:30`, `11:00 am–1:00 pm`. The timetable email writes times every which way, so render anything from it through `normTimes()`.
- **"Updated" line:** "Updated 30 Nov, 1:53 pm by <name>".
- **Subject codes:** show them through `dispCode()` ("SBM A", not "SBM_A"). In grids, show the matched code (`entry.subject`), not the email's spelling ("GOS", "CT-B").
- **Mess menu text:** render through `tidyMenu()`, which fixes comma spacing. Leave the mess's own spelling alone.
- **Names:** `extract.py` fixes ALL-CAPS and all-lowercase names (`tidy_name`) and "Prof."/"Dr." (`tidy_title`). Name matching (placements, search) is case-insensitive.

## 6. Accessibility
- Contrast as in §4.2. Focus is always visible (3px `secondary` outline with 2px offset); never remove it without a replacement.
- Every icon-only button has an `aria-label`. Menus use `role="menu"`/`menuitem`/`menuitemradio` with `aria-checked`. Tabs use `role="tab"` and `aria-selected`. Dialogs and sheets set `aria-modal` or are closable with Escape.
- **Modals:** give every new dialog or sheet `role="dialog"`, `aria-modal="true"` and an accessible name. The focus manager at the end of the main script finds them automatically: it keeps Tab inside the open one, moves focus in when it opens, and returns focus to the opener when it closes. A dialog that fades via `visibility` (like `.sf-overlay`) must also toggle an `.open` class, because that is how the manager tells it's open.
- **Navigation labels:** the visible label is the accessible name, so never put `aria-hidden` on it.
- **Horizontal scrollers:** any `.tt-scroll` (or other element that scrolls sideways) gets `tabindex="0"`, `role="region"` and an `aria-label`, so keyboard users can focus it and scroll with the arrow keys. This includes ones built in JavaScript strings.
- **Test:** after any UI change, run axe on every view in light and dark (no critical or serious findings allowed), tab through every dialog, and check that the nav reads as five named buttons.
- **M3 audit (Dec 2026, phone 375px and laptop 1366px, dark and light):** all colour, type, shape and motion values come from tokens (remaining exceptions are decorative: 2px progress bars and drag handles, emoji sizes, and stagger delays). Text contrast passes 4.5:1 everywhere except the decorative "·" separators. No text under 11px. No sideways page scroll. Every interactive element has an accessible name. Touch targets all meet 48dp.
- **UI/UX bug sweep (Dec 2026):** scanned every screen at 320, 375, 768, 1366 and phone landscape, in dark and light, with and without a chosen name, for clipped text, off-screen content, overlapping controls, broken images, bad text ("undefined", "NaN"), sideways page scroll and console errors. Fixed: the hidden celebration banner was keyboard-focusable while invisible (now `visibility:hidden` until shown); the Classes title truncated to "Cla…" at 320px (toggle and title tightened below 360px); the Faculty page scrolled 12px on a 768px-tall laptop (bottom padding 48→32px); the chai card's "I've sent a chai" button could clip when it wrapped.
- **Touch targets:** every tappable control has at least a 48×48dp target, even when drawn smaller (40dp buttons and segmented buttons, 32dp chips). Use an invisible `::after` hit area, never clip it with `overflow:hidden` on the parent, and keep at least 48dp between the centres of neighbouring targets (rows of chips need 16px row gap). Check with `document.elementFromPoint` 24dp above and below each control, not with its box size.
- Respect `prefers-reduced-motion`.
- Phone inputs are at least 16px so iOS doesn't zoom on focus.

---

## 7. Privacy and data

**The site is public.** Anyone with the link, plus search engines and archives, can read everything in `index.html`, including its source. Treat every byte of embedded data as published to the internet, permanently: git history and caches keep old versions.

**Data inventory**

| Data | Source | Shown where | Rule |
|---|---|---|---|
| Student names, roll numbers, major, minor, subjects | Roster xlsx (CI secret) → `extract.py` | Everywhere personalised, rosters, Directory | Needed for the core journeys |
| Emails | Roster | Directory, person sheet, Copy emails | **Only `@nmims.in` addresses**, lowercased. Personal addresses are dropped in `extract.py` (owner decision). |
| Placement announcements (name, company, date) | `sources/placements.json` (hand-edited) | Banner, profile chip, People stats | Only what the owner adds, as announced publicly to the batch |
| Congratulations ("Cheers" sheet: placement key `name@date`, device, plus the cheering student's name/roll like any event) | `cheer` event → Apps Script | Counts only, on the Congrats card (`?action=cheers`) | Owner decision (Dec 2026). Who congratulated whom stays in the owner's sheet; the page only ever gets a number per placement |
| Faculty names, rooms, schedule | Timetable email | Classes, Faculty | Fine: it's operational data |
| Timetable sender | Mail header | "Updated … · name" | Show the name only; the address isn't needed in the page (see §13) |
| Analytics events, **attributed to the student** (name + roll), plus who they plan free time with and whose profile they open | `trackAnalytics` → Apps Script | Owner's private sheet only | Owner decision (§12). The sheet and anything derived from it (usage ranking, friendship chart) are never published or shown to the batch. See §9.2 |
| Native-language code per roll (e.g. `bn`, `ml`), for the "I'm bored" lines only | Derived once by hand from the State column of the batch profile sheet (Master Data); hard-coded as `BORED_LANG_BY_ROLL` in `index.html` | Nowhere as text: it only picks which language 2 of the 10 bored lines are in | Owner decision (Dec 2026). Codes only, never states, cities or addresses; the sheet is never copied into the repo. Hindi is the default, so Hindi-belt rolls are left out (83 entries). A removal request deletes that roll's entry. |

**Rules**
- **Minimise.** Publish a field only if a CUJ needs it. Never publish phone numbers, home addresses, grades, attendance figures, photos, gender, or anything a student would reasonably expect to stay private.
- **New personal data is a one-way door.** It needs the owner's explicit approval, a brief (§0.3 item 8), and a decision-log entry. Prefer doing the filtering in `extract.py`, so the bot can't reintroduce it.
- **Removal requests.** If a student asks to be hidden, honour it in `extract.py` (exclude or blank the field), not just in the UI.
- **Don't build features that expose data indirectly**, such as search that reveals hidden fields or exports of the full roster.

## 8. Performance and reliability

Design for a mid-range Android phone on patchy 4G, with data that costs money.

| Budget | Target | Now |
|---|---|---|
| `index.html` transferred (gzip) | ≤ 128 KB (raised from 120 KB by the owner, Dec 2026) | about 123.6 KB |
| Fonts | 1 file, ≤ 60 KB | 51 KB (Google Sans Flex, weight axis only) |
| Third-party scripts / CSS / fonts | 0 | 0 |
| Largest Contentful Paint (slow 4G, mid-range phone) | < 2.5 s | — measure in Chrome DevTools before big changes |
| Interaction to Next Paint | < 200 ms | — |
| Cumulative Layout Shift | < 0.1 | — |

- **Offline:** the service worker serves the last page. Features must degrade gracefully offline: show cached data and say so, and disable only what truly needs the network (feedback, reviews).
- **Freshness:** always show when timetable data was last updated, and never present stale data as current.
- **Lists over about 300 items** render in pages or incrementally, and nothing heavy runs on every keystroke.
- **The bot is a dependency.** A change that relies on new data must handle that data being missing (a new term, an empty week, a failed email).

## 9. Measurement

### 9.1 Goals → Signals → Metrics
Every feature brief states:
- **Goal:** what the student achieves.
- **Signal:** the behaviour that shows it.
- **Metric:** the number to watch.

For example, Directory: goal "reach a classmate fast"; signal "emails copied"; metric "copy events per week". Pick the HEART dimension that matters: **H**appiness (ratings, reviews), **E**ngagement, **A**doption, **R**etention, **T**ask success.

### 9.2 Analytics rules
Events go through `trackAnalytics(name, roll, extra, evt)` and reach the owner's Google Sheet with the fields `s` (session), `d` (device), `name`, `roll`, `ts`, `ua`, `ref`, `extra`, `evt`. **Keep these fields**: the Apps Script and sheet depend on them.

- **Attribution (owner decision):** `name`/`roll` always mean *the student using the app*. Call with `''`, `''` and `trackAnalytics` fills them from `selectedStudent`. Never put another person in `name`/`roll`.
- **Other people go in `extra`** as `friend:<roll> <name>` or `person:<roll> <name>`. Roll first, so the sheet can join on it.
- **`extra` format:** `key:value;key:value` (e.g. `mode:grid;range:day`).
- **Anonymous reviews stay anonymous:** when the student picks "A classmate", the review event carries no name or roll. The app promises this.
- **Never log:** email addresses, feedback or review text beyond what the student submits, or anything typed into a field other than name search.
- **One action, one event.** Check for an existing event before adding one, and don't log on render or on programmatic calls.

| `evt` | When | `extra` |
|---|---|---|
| `pageview` | Every load | `mode:pwa\|browser;net:on\|off;hash:#tt;pf:android\|ios\|desktop;w:412;data_age_h:<hours since the timetable was updated>;visit:<loads on this device>;day_n:<distinct days used>;gap_d:<days since last used, blank on first>;src:<?src= or utm_source, if any>;fit:1\|0\|-;vh:<innerHeight>[;away_m:<minutes>;away_tab:<tab>]` (`away_m`/`away_tab` only on the reload after 5+ minutes in the background); (`fit:1` = Today fitted one screen, `0` = a phone screen too short so it scrolls, `-` = not a fitting screen: desktop, landscape or under 600px tall; see §3) |
| ~~`resume`~~ | Retired Dec 2026: coming back after 5+ minutes now reloads the page, so it's a `pageview` with `away_m` and `away_tab` | — |
| `session_end` | Each time the app leaves the screen (hidden, closed, switched away); sent with `sendBeacon` so it survives closing | `secs:<on-screen seconds>;tabs:home=40,tt=12;switches:<tab changes>`. Tabs under 1s are left out |
| `perf` | Once per load, 4s after `load` (or when hidden first) | `ttfb;dcl;load;lcp` in ms, `sw:1\|0` (service worker served it), `kb` transferred, `nav:navigate\|reload\|back_forward` |
| `card_tap` | A Today tile tapped | `card:class\|class_free\|meal\|pick\|exam\|exam_done` (`exam` = the exam-day card). The `view` that follows says where it went |
| `food_range` / `tt_range` / `free_range` | Range pill tapped by the student (not the automatic reset to Today) | `range:today\|tomorrow\|thisweek\|nextweek…` |
| `fac_open` | A faculty member expanded | `fac:<name>` |
| `dir_filter` / `people_sort` | Directory Everyone/SPCs changed / subject chart sort changed | `who:all\|spc` / `sort:trim\|count\|name` |
| `free_cell` | A slot tapped in the Free together grid | `slot:<index>;group:<friends in the group>` |
| `profile_open` / `unselect` | The You sheet opened (tap or the app asking for a name) / name cleared | `named:1\|0` / — |
| `menu_open` | ⋮ menu opened | `tab:<where>` |
| `bored` / `easter_egg` | "I'm bored" streak ended before the game / reached the game on tap 10; `easter_egg` also when the SPC or Founder profile chip's note is opened | `taps:<n>;lang:<code>` / `bored:10;lang:<code>`, `spc_note`, `founder_note` |
| `wall_next` | Student tapped the Wall of love for another review (not the 8s auto-rotate) | — |
| `celebrate_shown` | Congrats card shown on Today (once per load) | `n:<placements>[,me]` (`me` = the placed student's own card) |
| `celebrate_expand` | "Show all" on the Congrats card | — |
| `celebrate_person` | A name on the Congrats card tapped (opens their profile) | `person:<name>` |
| `celebrate_share` | The placed student tapped Share on their own card | `company:<company>` |
| `cheer` | Congratulate tapped (one per device per placement; also the counter) | `<name@date>\|…` |
| `celebrate_dismiss` | Congrats card dismissed (hidden for this visit; back on the next app open) | — |
| `maker_stats` | Maker's hidden placement stats sheet: opened, a company expanded, closed (owner only) | `open` \| `company:<name>` \| `secs:N` |
| `notice_shown` | Class notice popup shown (once per app open, until the notice ends) | `id:<notice>` |
| `notice_open` | "See in timetable" tapped in a class notice popup | `id:<notice>` |
| `notice_dismiss` | Class notice popup closed (for this visit; it shows again on the next open) | `id:<notice>;by:x\|close\|scrim\|esc` |
| `desk_seen` | SPC and the founder only: the Placement desk at the bottom of People has been at least 60% on screen for 1 s; once per People visit (a fling past doesn't count) | `secs:<seconds since People opened>;scrolled:0\|1` (`0` = already on screen when People opened) |
| `install_prompt_shown` | Install button actually shown, once per session | — (with `install`/`installed`, gives the install rate) |
| `view` | Switching destination, People tab or Classes view | `tab:home\|tt\|food\|faculty\|students`, `people:<tab>` or `classes:tt\|free` |
| `select` | Student picks their name | `from:search\|recent\|free` |
| `search` / `search_none` | Name search (after 0.9s) | `q:<text>;matches:<n>`. `search_none` means a student may be missing from the roster |
| `view_tt` | Looking at someone else's timetable | `person:<roll> <name>;from:picker\|person` (who looks up whom) |
| `friend_tt_open` | "Search a friend's timetable" on Today | `from:today` |
| `free_from_view` | "Compare free time with X" | `friend:<roll> <name>` |
| `free` / `free_remove` | Free together friend added or removed | `friend:<roll> <name>;group:<size>` (the friendship chart) |
| `person` / `person_mail` | Person sheet opened / "Send email" tapped | `person:<roll> <name>` |
| `copy` | Copy emails; copy a name and roll number from the person sheet | `copy_emails:<scope>:<count>`; `copy_id:you\|self\|person` (`you` = the You sheet, `self` = your own person sheet) |
| `tt_view` | Cards/Grid switched | `mode:cards\|grid;range:day\|week` |
| `tt_all` | "Everyone's" chip on Classes turned on or off | `on:1\|0;range:today\|tomorrow\|week\|next;mode:cards\|grid` |
| `theme` / `palette` | Theme mode or colour changed | `mode:<m>` / `palette:<p>` |
| `exam_tab`, `exam_open` | Exams (`exam_open` = the Exams view was opened; with `view` `classes:exams`) | `tab:<tab>` |
| `fac_week` | Faculty week range changed | `fac:<name>;week:<range>` |
| `fms_click`, `student_portal_click`, `attendance_click` | Portal chips | where it was tapped (`today`; `id_bar` before Dec 2026, when the profile sheet also had them) |
| `install`, `installed`, `install_dismissed`, `install_guide`, `installed_open` | Install flow; `installed` fires once, from `appinstalled`; `installed_open` once per IST day | — |
| `suggest_open`, `suggest_cancel*`, `suggest` | Feedback | `suggest` carries the submitted text |
| `love_*`, `review` | Support/review flow | as before; `love_open_app` fires with `razorpay` when the Razorpay button is tapped. `love_open` carries the source (`auto`, `auto_follow`, `rate`, `menu`, `footer`, `wall`) |
| `love_dismiss` | Hearts/review/chai card closed without finishing | `step:rate\|review\|pay\|meh;round:first\|follow\|rate\|menu…` (where the review drive loses people) |
| `dont_click` | "Don't click" button | `quote#<n>;count:<n>` |
| `error` | Uncaught error or unhandled promise rejection, up to 3 per session | message and line |

**Reading the sheet** (owner's weekly scorecard):
- **Most active students:** count rows per `roll` for the last 7 days, e.g. `=QUERY(A:I,"select <roll>, count(<evt>) where <ts> > date '…' group by <roll> order by count(<evt>) desc")`.
- **Friendship chart:** filter `evt = free`, take `roll` and the roll after `friend:` in `extra` as an edge, and count each pair. Paste the pair list into any network-graph tool, or a pivot table for a matrix.
- **Adoption:** distinct `roll` (or `d`) per week compared with the roster size. **Retention:** share of last week's rolls seen again this week.
- **What's used:** `view` rows by `extra`. **Search failures:** `search_none` rows. **Stale data:** `data_age_h` on `pageview` above ~168. **Errors:** `error` rows per day.
- **Do students look beyond their own classes?** distinct `roll` with `tt_all` `on:1` per week ÷ distinct `roll` with `view` `tab:tt`. Almost none over a term → remove the chip (§9.3).
- **Time spent:** sum `secs` from `session_end` per `roll` per week; median per visit. Split `tabs:` to see which destination holds attention.
- **Return rate without joins:** `pageview` rows with `gap_d` 1–7 vs. above 7; `day_n` shows how many days each device has used the app.
- **Review drive funnel:** `love_open` (`auto`, `auto_follow`) → `love_rating` → `review`; `love_dismiss` by `step` and `round` shows where people drop.
- **Today as a launcher:** `card_tap` per `pageview`. **Food planning:** share of `food_range` that isn't `today`.
- **Do SPC find the Placement desk?** `desk_seen` ÷ SPC `view tab:students`; `secs` and the share with `scrolled:1` show how far down it is. Low reach or long `secs` → move it up or link it from Today.
- **Shared links:** `pageview` with `src:`. **Install rate:** `installed` ÷ `install_prompt_shown`.
- **Does Today fit?** share of phone `pageview`s with `fit:1`, by `vh`. With it: portal taps from Today per Today visit, before vs. after Dec 2026.
- **Speed:** median and 90th percentile `lcp` from `perf`, split by `sw` (cached vs. network). Budget in §8.
- **Sheet size:** all of this is roughly 15–25 rows per active student per day. Archive the Activity Log each term (copy the sheet, clear rows) before it nears Sheets' limit.

### 9.3 Prune
At the start of each term, check usage and data correctness:
- Features with almost no use for a whole term are candidates for removal, which the owner decides.
- Fix stale copy, dead links and wrong data.
- Update this guide.

### 9.4 Every change ships with its tracking (standing owner instruction, Dec 2026)
Whenever anything new is added or changed (feature, control, screen, prompt, setting, flow), decide whether it should be tracked and **add the tracking in the same change, without being asked**. Don't wait for the owner to request it.

1. **Ask what decision the data would drive.** Is it used? Does it work? Where do people drop out? Should it be removed (§9.3)? If no decision would change, don't track it.
2. **Reuse before adding.** If an existing event fits, add a key to its `extra` (as `pageview` gained `visit`, `love_open` gained `auto_follow`). Add a new `evt` only for a new kind of action.
3. **Follow the existing shape:**
   - snake_case `evt`, named for the action (`fac_open`, `card_tap`, `<area>_range`);
   - `extra` as `key:value;key:value`;
   - call `trackAnalytics('', '', extra, evt)` so the student is filled in, and put other people in `extra` as `person:` / `friend:` (§9.2);
   - user actions only: never on render, timers or programmatic calls. Put the call in the `onclick` or after a user-only check, as `rangeTap()` and `wall_next` do;
   - one action, one event. A destination change already logs `view`, so log only the source (`card_tap`), not the destination again.
4. **Funnels get every step.** For any multi-step flow, track the open (with its source), each step, completion, and where people close it (like `love_dismiss`).
5. **Respect the limits:** no typed text except name search and what the student submits; no emails; no new kind of personal data without the owner's approval (§7); nothing noisy (scroll, hover, per-render). Keep the sheet's growth in mind.
6. **Unknown `evt` values need no Apps Script change**: they land in the Activity Log. Only add a dedicated sheet in `google-apps-script/Code.gs` if the owner wants one.
7. **Document it in the same commit:** a row in the §9.2 table, a scorecard line if it answers a new question, and a mention in the decision-log entry.
8. **Verify** in the browser by stubbing `trackAnalytics` (it does nothing on localhost) and checking each event fires once, with the right `extra`.

---

## 10. Launch checklist (how to make a change)

1. **Work directly on `main`** (see `GITHUB_FLOW.md`). Preview locally or on a branch first. The staging repo is retired.
2. **Find the right place:** the placement rules (§3.1), colour job (§4.2), type level (§4.3) and component (§4.5). Reuse existing classes before adding new ones.
3. **Edit `index.html` directly.** CSS goes in the `<style>` block next to its component section; JS goes in the main script in the same style.
4. **Check before committing:**
   - [ ] Phone (412px) and desktop (1280px), light and dark, on every destination you touched
   - [ ] First run (clear `localStorage`: no name chosen) and with a name chosen
   - [ ] Deep links `#tt`, `#food`, `#faculty`, `#students`, `#subjects`
   - [ ] No console errors. The script still parses (for example `node -e "new Function(<script contents>)"`).
   - [ ] The data markers in §2 are untouched; `extract.py` can still run
   - [ ] Contrast, 48dp targets, keyboard focus, reduced motion
   - [ ] New feature: the brief (§0.3) was approved and the build matches it. Change: the second-order review (§0.4) was done.
   - [ ] Every CUJ (§3.2) still meets its success bar, walked on a phone
   - [ ] Every state: first run, no name, empty, offline, long names and many items, seasonal (holiday, exams, empty next week)
   - [ ] Anything made redundant was removed or merged as agreed
   - [ ] Tracking (§9.4): the change was considered for tracking; events added, verified and listed in §9.2 (or a one-line reason none were needed in the decision log)
   - [ ] Privacy (§7): no new personal data without approval; new analytics events carry no content or personal data
   - [ ] Performance (§8): `gzip -c index.html | wc -c` stays within budget; no third-party requests added
   - [ ] One-way doors (§0.1 #12) are approved and logged; the change can be undone by reverting one commit
   - [ ] If the change touched any design-system or structural decision: `AGENTS.md` is updated in this commit (sections, tables, decision log)
   - [ ] If palettes exist: every palette checked in light and dark
5. **Commit messages:** an imperative subject line, then the why. One logical change per commit.

## 11. Do and don't (quick reference)
**Do**
- Use tokens for every colour, type style, corner, shadow and easing.
- Put new features inside an existing destination.
- Put rare actions in ⋮.
- Make category colour a small marker and state colour `primary`/`secondary-container`.
- Keep Today meeting CUJs 1–3 (§3.2).
- Tie every feature to a CUJ and a metric (§9).
- Remove or merge whatever a new feature makes redundant.
- Flag problems you notice, even outside the request (§0.5).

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
- Publish new personal data, or log content or personal data in analytics, without the owner's approval.
- Add a second way to do something that already has one.
- Silently expand, shrink or "improve" a request beyond what was agreed.

## 12. Decision log
| Decision | Why |
|---|---|
| Material 3 with Google Sans Flex and Material Symbols | It should feel native to students on Android. Everything is self-hosted for the CSP. |
| Amber theme (seed `#9a6a1f`), warm neutrals | A warm, friendly identity that still reads as a Google app. Earlier candidates were brown, clay/Claude, Google Blue, terracotta, rose and olive. |
| Neutral glance cards on Today; category colours as markers | Colour signals meaning, and the hero shouldn't compete with the meal card. |
| Subjects in OKLCH with evenly spaced hues | The old HSL hues didn't look equally bright and had near-duplicates (two blues, two reds). |
| Identity behind the avatar | It's set once, so it shouldn't take two-thirds of every screen. |
| Five destinations; Subjects inside People | M3 navigation limit. |
| The support card is framed as a chai for Ronny, not a payment: "Buy Ronny a chai" (menu, Today footer, card title); never "chip in", "donate" or "pay". It opens with one short first-person paragraph on why the app was made (keep them short), then one main action. Copy sits inside the ID box, next to the ID, and turns into "Copied ✓" . One main action (owner, Dec 2026, after Razorpay): a filled "Buy a chai" button that opens the Razorpay payment page (`LOVE_RZP`) in a new tab, with the line "You choose the amount. Any UPI app works." under it. The manual UPI ID, Copy, GPay / PhonePe / Paytm buttons, QR and WhatsApp were removed; there is no payment link inside the app. No "Not now" / "I've sent a chai" row (owner, Dec 2026): the × closes the card. A subtle retro-game touch on this card only (owner asked for a jinxed.party-style vibe, but subtle): an 8-bit chai cup SVG (crisp pixels, theme colours, stepped steam) after the title instead of the ☕ emoji. "Buy Ronny a chai" on the card title and the Today footer link is drawn in a hand-made 8-bit typeface: 5-pixel all-caps arcade letters ("BUY RONNY A CHAI"), sized to the type around them (inline SVG pixels; 3px per pixel = 15px caps on the card, 2px = 10px caps in the footer, matching the 14px text beside it; whole pixels only, or the edges blur; the footer uses a smaller 8×8 cup; one SVG per word so it can wrap, a `.sr-only` copy for screen readers), not a font file: no download, works offline, takes theme colours. To change the wording, regenerate the glyph SVGs. The footer buttons use 8px side padding so both fit on one row down to 360px; below that the row wraps. Body type and layout stay M3; reduced motion turns the animations off. The Today "Search a friend's timetable" bar is hidden until a name is chosen, so "Choose your name" is the only prompt. The Today footer reads "Love this app? Buy Ronny a chai" on one row (wraps below 360px), with "Send feedback" centred on its own line below (owner, Dec 2026). The inline "Search by name or roll" bar on Today is gone too: the Choose your name card and the avatar both open the name sheet. | It used to show a random paragraph, a UPI box, a WhatsApp button with instructions, a QR block, two buttons and fine print on one card, then lost the personal note and did not say who the chai was for. Razorpay's page lets people use any UPI app or a card, so one button covers any UPI app. |
| Where the asks live (owner, Dec 2026). Rule: one unprompted ask, a one-tap rating, and at most one follow-up that the answer earns; anything people tap goes straight to what it says. **Rating:** only the one-time timed prompt (`openLove('auto')`, after 2–12 days of use). **Review:** after a 4–5 heart rating, or "Add yours" on the Wall of love (hidden once they've reviewed). **Today footer:** "Love this app? Leave a review" (`openLove('review')`: hearts, then the review for 4–5 or feedback for 1–3; doesn't use up the timed prompt), and the pixel chai link under it. **Chai:** menu and Today footer open the chai card directly (any `openLove` source but `auto`), plus a quiet link after a posted review. **Feedback:** overflow menu only (removed from the footer so it holds two asks, not three), and after a 1–3 heart rating. Skipping the review closes the card. | The timed prompt chained rating → review → chai (three asks in a row), and the menu's "Buy Ronny a chai" opened the rating instead of the chai card. Skipping a review said "Sent for approval". Posting a review overwrote the pixel chai title. |
| Overflow menu: "Don't tap this" keeps the menu open, so people can tap it again and again. Under it, "I'm bored" is an easter egg: taps 1–5 change its label to "Okay.", 6–9 to "Okay, fine.", the 10th to "One more. I dare you.", and the 11th ("Fine. Go play.") opens jinxed.party (menu stays open; taps count only within 2.5s of the last) in a new tab (same tab if a new one is refused). No counter or hint, on purpose (owner, Dec 2026). | The menu used to close 0.7s after Don't tap this, so every repeat meant reopening it. `window.open` must run inside the tap itself or popup blockers stop it. |
| Page swiping is switched on as soon as the page is parsed (`DOMContentLoaded`), not on `load` | `load` waits for every image, font and outside script, so after a refresh swipes did nothing for a few seconds on phone networks. |
| On phones, choosing your name opens an M3 full-screen search view (`body.pf-search`): field pinned to the top, results listed under it, the sheet sized to `visualViewport` (`--vvh`, `--vv-top`) so the keyboard never covers it. On whenever no name is chosen, or while the field has focus in the profile sheet. The field is focused inside the tap (`openProfile`), not on a timer. Title reads 'Choose your name' until a name is picked | The profile sheet sat at the bottom of the screen with results dropping below the field, so the keyboard covered both, and iOS ignored the timed `focus()`, so the keyboard needed a second tap. `sdFitAll` no longer caps this list at 320px. |
| Segmented buttons round their first and last *visible* segment (`.seg-ind:first-child + *` as well as `:first-child`) | The touch-target change moved the rounded ends from the container onto the end segments, but a script inserts a hidden `.seg-ind` span as each group's first child, so `:first-child` hit the hidden span and every group's left end (Timetable, Today, Cards) came out square, looking cut off. Check corners, not just widths, when auditing. |
| On phones, segmented buttons (Today / Tomorrow / This week / Next week, Timetable / Free together) size to their labels and share out the leftover space (`flex:1 1 auto; min-width:min-content`), instead of equal widths | Equal widths (`flex:1 1 0; min-width:0`) left "Next week" exactly 0px to spare at 360px, so on real phones its label was cut off at the rounded end. Now every label keeps at least 8px each side down to 320px. |
| **Page swipe (M3 swipeable destinations):** swipe left or right from anywhere on the screen (content, empty space, top app bar, nav bar) to move between Today, Classes, Food, Faculty and People. The page follows the finger 1:1 and the next page slides in beside it with a margin-wide gutter, already built and at the scroll position it was left at. On release it settles with a critically damped spring (no overshoot) that starts from the finger's speed; past a third of the width or a flick moves on, otherwise it returns. The nav bar switches the moment the swipe commits. The top app bar moves with the swipe: the two titles fade through (old out over the first half, new in over the second, each drifting 16px with the page), and the back arrow and the Classes view toggle fade and scale but never change width (animating width clipped them mid-swipe, which looked like cut-off pills). Tapping the nav bar plays the same header change as a 300ms decelerating tween (`HDR` in the script). No rubber band at the first or last page. A page reached by swiping never replays its entrance (no rise, no card stagger). A new swipe during a settle lands the old one first, so quick swipes always count. Not while a sheet, dialog or menu is open, on text fields, or on sideways scrollers (timetable grid, chip rows), which keep their own scrolling. Each page keeps its day/week. Reduced motion: no settle animation. | The first version clipped pages 16px short of the screen edge, showed never-visited pages blank, only worked inside the content area, and 'bounced' on landing because the page's entrance animation replayed. A later version suppressed the entrance with a `data-nav="swipe"` CSS rule removed on a timer; removing it restarted the animation ~1s after landing (a 12px drop and rise). Fix: on landing, `finish()` every animation in the new panel (`getAnimations({subtree:true})`); never gate animations on a timed attribute. The same restart happens when a short swipe springs back (lifting the drag-time `animation:none` replays the rise on the page you never left), so `cleanupFor` finishes the animations of both panels on every drag end, committed or not. Landing never rebuilds the page that slid in (`window.__pgBuilt` skips `renderTabContent` in `showMainTab`): it was built when it peeked, and rebuilding it replaced the element under the finger, so the next quick swipe went to a detached node and was lost (every second fast flick did nothing). The spring clamps its initial velocity so it can't overshoot. Don't clip `<html>` for this: mobile browsers widen the viewport; clip `.wrap` with `overflow-x:clip` (keeps the sticky top bar). |
| With no name chosen, Classes asks you to choose yourself: the chip reads "Choose your name" (tinted, person icon) and opens the profile sheet; the "Showing everyone's classes" note carries a "Choose your name to see only yours" button | The chip used to say "Everyone's classes" and open a search for anyone, which is not the first job. Viewing someone else still works once you are chosen, and from Today's friend search. |
| Timetable grids show the professor as title + first name ("Dr Dileep"); cards, Today and the Faculty list keep the full name | Grid cells are narrow and the full name wrapped or was cut off. `shortProf` / `gridLine` do it; the stored data is unchanged. |
| Back works in three steps: close the open sheet, then go to Today, then leave the app. Opening a tab from Today adds one history entry; moving between tabs replaces it. A back arrow sits left of the title on every tab except Today and does the same as the swipe | Every tab switch used to add a history entry, so swiping back replayed every tab visited. Sheets (profile, theme, person) add an entry while open so back closes them first. Code: `HIST`, `openLayer`, `layerDone`, `goBack`. |
| In Classes the Timetable / Free together switch is the first control and never moves; only the content under it slides sideways | When the switch jumped up as the who chip disappeared, Free together felt like a different page. Done-for-today tile: the sign-off and "All classes" share one row (no wasted line). |
| Today tiles that open a tab end with a labelled chevron ("All classes ›", "Full menu ›"), and the new tab slides in from the right | A whole-card button gives no hint that more sits behind it. The chevron says there is more; the forward slide says you went deeper. Tab-bar taps keep the plain rise. Reduced-motion users get no movement. |
| Classes shows anyone's timetable; Free together lives in Classes (2026-12-05) | Owner feedback: students check friends' timetables often, and use Free together while checking their own week. A friend search sits on Today too; Free together does not, because it's used from Classes, where it's one tap. Your own name stays the saved default; viewing someone else is temporary (refresh returns to yours) and never changes Today or analytics attribution. Free together left People so it has one home. |
| Food "This/Next week" | Students think in dates, not the mess's Week 1/Week 2 cycle. |
| Theme: System / Light / Dark in ⋮ | The old toggle had no way back to following the phone's own setting. |
| Multiple palettes follow §4.6 | Palettes are token sets only, so every screen stays consistent and dark mode keeps working. |
| College emails in People (Directory, person sheet, Copy emails) | Owner's call. The site is public, so **only `@nmims.in` addresses are published**. `extract.py` drops personal addresses (Gmail etc.) at build time, and the UI never shows a non-college address. Copy actions log counts only, never addresses. |
| Redundancy check for the email feature | "Compare with classmates" overlaps with Directory search; merging is proposed (§13 #2). |
| Product process modelled on Google app teams (§0, §3.2, §7–§9, §13) | Critical user journeys with success bars, Goals → Signals → Metrics, privacy and performance reviews, second-order review (redundancy, breakage, people affected, reversibility), proactive flagging, and measure-and-prune. These apply to every request without the owner having to ask. |
| All three portals on Today, not in ⋮ | Owner's call: students use FMS and the Student Portal often enough that they belong next to Attendance. They're grouped as one row of assist chips so they read as a single "college links" set. |
| Five palettes in a Theme dialog (mode + colour together) | More than four options don't fit a menu group; combining mode and colour mirrors Android's "Wallpaper & style". Subject, meal and status colours stay fixed so they keep their meaning. |
| Install as a one-time snackbar | A FAB is reserved for a screen's main action. |
| Analytics attributed to named students, including who plans free time with whom (former §13 #1) | Owner's call: he wants to know who uses the app most and to see a friendship chart. No in-app notice or opt-out (owner's call). Mitigations: the data lives only in his private sheet and is never published; anonymous reviews carry no identity; no emails or free text beyond submitted feedback. Revisit when India's DPDP Rules' notice and consent duties apply (13 May 2027). |
| Copy audit applied (2026-12-04; also fixes former §13 #12 and #13) | One term per thing (§5.1), one date/time format (§5.2), no spatial references, Ronny's voice, honest empty states. The donation ask was removed from the Today class card, leaving the footer as the only ask. "1st/2nd week menu" was removed, per the Food decision. |
| Accessibility fixes from the QA pass (former §13 #7, #9, #11) | Nav buttons are named by their visible label; all modals share one focus manager (trap, focus in, return to opener); sideways-scrolling grids are focusable regions. Verified: axe shows no critical or serious findings in 30 view/theme combinations, and all five dialogs and the profile sheet keep and return focus. |

---

## 13. Open issues and proposals
Known problems and pending ideas. Each needs an owner decision before work starts. When one is resolved, move it to the decision log.

| # | Issue / proposal | Why it matters | Recommendation |
|---|---|---|---|
| 2 | **"Compare with classmates" has its own people search**, which duplicates Directory | Two ways to find a person (§0.1 #3) | Add "Add to compare" to the person sheet and Directory rows, then remove the separate list |
| 3 | **Today shows only the current/next class and the one after** | CUJ 1 and 4: students want the rest of today at a glance | A compact "Later today" list under the hero |
| 4 | **The timetable sender's email** sits in the page data (`last_updated.sender`) | Not needed; only the name is shown (§7) | Strip the address in `extract.py` |
| 5 | **Earlier versions published all emails**, personal ones included, and they remain in git history and old deploys | Can't be fully undone; publishing is a one-way door | Owner to decide whether to rewrite history (disruptive) or accept it |
| 6 | **Load metrics (LCP / INP / CLS) not yet measured** on a real mid-range phone | Performance budget in §8 is unverified | Measure once on the live site with Chrome DevTools throttling. Update Dec 2026: the `perf` event now reports real-phone LCP and load timings to the sheet; INP and CLS still unmeasured. |
| 8 | ~~**First run shows the portal chips twice** on Today (in the inline name search and in the portal row) | Redundancy (§0.1 #3) introduced when the portals moved to Today | Show the portal links only in the profile sheet once it's a sheet, and hide them inline Fixed Dec 2026: the profile sheet no longer has portal links at all.~~ |
| 10 | ~~**The hidden celebration "Dismiss" button is first in the tab order**~~ Fixed: the banner is gone (Congrats card, Dec 2026), before "Skip to content" | Keyboard and screen-reader users hit an invisible control first | Make the banner `inert`/`hidden` while it isn't shown |
| 14 | ~~Touch targets below 48dp~~ **Fixed (Dec 2026 M3 audit).** Every control now has a 48dp target | Segmented buttons, chips, text buttons, sheet buttons and icon buttons keep their M3 look (40/32dp) with an invisible 48dp hit area; chip rows use at least 16px of row gap so areas never overlap; the People roster chips are 40dp with 8px gaps | Keep it this way for new controls |
| 15 | **Dead code with hard-coded colours** (`PAL` table in JS) and one inline `font-size:12px` in the student list | Breaks the token rule in §4 | Delete `PAL`; move the inline style to a class |
| SPC placement desk + seal (owner, Dec 2026). The 10 Senior Placement Committee members (`SPC_ROLLS`, keyed by roll so a roster rename can't drop anyone: H007 Arjya, H002 Heeral, H101 Mahika, H144 Shreya Shivangi, H011 Sanidhya, H146 Jay Dave, H060 Arsh, H160 Nikhar, H170 Sanskar Tulsian, H058 Ankush) see the People-page placement stats as a full "Placement desk" card: count + %, a final/PPO bar, companies, this week's adds, latest company and date, "N to go, <first name>". Everyone else still gets the numbers, as one faint label-small line (42% opacity), never hidden. Badge: a tertiary scalloped seal on the avatar, and an "SPC · Senior Placement Committee" chip in the profile that stamps in the first time and opens a short thank-you note on tap. It's a client-side gate on the chosen name (anyone can pick an SPC name), which is fine for cosmetic stats, not for anything private. The metric re-renders on identity change (`syncIdentity`); count-up marks elements `data-cu` so they never animate twice. Footer "Leave a review" gets a ❤️. |
| SPC seal beside names, for everyone (owner, Dec 2026). `spcMark(name)` adds the seal after an SPC member's name in name search, friend search, the People list, compare badges, class chips, the directory, the person sheet and the Congrats banner (banner checks both the placement name and its `roster` alias). Tertiary on neutral surfaces, `currentColor` on the colour-coded chips so it keeps their contrast. Screen readers hear "Senior Placement Committee". |
| Name search never scrolls sideways (owner, Dec 2026). The recent-row × had a 12px tap halo that poked past the list's right edge (347/343 at 375px); it's now `inset:-8px 0` inside `.sd`, and `.sd` is `overflow-x:hidden` as a backstop. Long names and major · minor lines wrap instead of ellipsing, so nothing is cut off at 320px. |
| Directory: Everyone / SPCs dropdown (owner, Dec 2026). A native `<select id="dirWho">` styled as an outlined dropdown chip (phones get their own picker) replaces the visible count; its options carry live counts ("Everyone (145)", "SPCs (10)") that follow the search. SPCs filters to `isSPC`, turns the chip tertiary, and "Copy shown emails" then copies just the committee. The old count stays as screen-reader-only live text. |
| Engraved SPC seal reverted (owner, Dec 2026): it didn't look good, so the profile badge, desk header and person sheet are back to the small star seal and the bold "SPC" text in the badge. |
| Today header is you (owner, Dec 2026). Once a name is chosen, the top bar on Today shows the first name, then a squircle "SPC" pill (filled tertiary, bold, 24px tall, 8px corners) for the committee, then a tonal 🎉 company pill if placed ("PPO · X" for PPOs). Other tabs keep their names. `titleHtml(id)` is the one source for the title, used by `showMainTab`, the header tween (`HDR`, so pills slide/fade with the title on tab change and swipe) and `syncHeaderTitle()` on identity change. Motion: the name rises 8px and fades in (emphasized-decelerate), the pills pop from 0.6 with a slight overshoot, staggered 120/200ms; no animation on first paint, on re-picking the same name, mid-tween, or with reduced motion. Space: the name never shrinks (capped at 55%), the company pill truncates first. The engraved seal was reverted at the same time. |
| "I'm bored" wording, take three (owner, Dec 2026). The reply changes every third tap: 1–3 "Okay.", 4–6 "Okay, okay.", 7–9 "Fine. Still here.", 10 "One more. I dare you.", 11 "Fine. Go play." and jinxed.party opens. Taps more than 2.5s apart start over. Lines live in `BORED_LINES`. |
| "I'm bored" scripts (owner, Dec 2026). Same arc every time: okay (taps 1–3) → okay, fine (4–6) → what can I do (7–9) → stop poking me (10) → a send-off line and jinxed.party opens (11). `BORED_SCRIPTS` holds 10 versions (some Hinglish: "Kya karun main?", "Bas karo, please", "Ruko zara, sabar karo"); one is picked at random when a streak starts, never the same as last time (`bored_last` in localStorage). Replaces `BORED_LINES`. |
| "I'm bored", final shape (owner, Dec 2026): every tap shows a new line, and the 10th tap opens jinxed.party. Each of the 10 `BORED_SCRIPTS` has 9 escalating lines (okay → okay, fine → what can I do → stop poking me → …) plus a send-off for tap 10; one is picked at random per streak, never the same as last time. Supersedes the every-third-tap rows above. |
| Laptop greeting (owner, Dec 2026). At 840px and up, Today's header is a Jarvis-style line: "Good evening, Jay." (morning/afternoon/evening by IST; "Still up, Jay?" 11pm–5am) with the SPC and placed pills, and a one-line briefing under it in body-medium (`jarvisBrief()`): the class you're in or the next one with room and time-to-go, or that today's done and what tomorrow opens with; a meal being served or starting within 30 min; for SPC with room to spare, "Placement desk: N of M placed". Late night it only mentions tomorrow's first class. No name: "I don't believe we've met. Choose your name and I'll take it from there." Two lines fit inside the 64px bar, so the bar never changes height between tabs. Motion: on open and on name change the greeting rises, pills pop, and the briefing types in behind a primary caret (14–32ms per char, ~1.6s cap; untyped text is held invisible so nothing reflows), then the caret blinks twice and fades. Refreshes quietly every minute; crossing the breakpoint re-renders without animation; reduced motion shows it all at once. Full text in a tooltip if it ellipsizes. Phones keep the compact first-name header. |
| Laptop greeting, revised (owner, Dec 2026). The bar is 96px on laptops (16px top padding) so the greeting isn't jammed against the top, and the greeting is headline-small. The sub line is now one short remark, never data the Up next cards already show (no subject, room, times or meals): `JV_LINES` by situation (stranger, late, holiday, in class, class within 20 min, a free gap, done, free day, timetable not out, and for SPC on a free stretch half the visits, the placement count). Wording is picked once per situation per visit, so the minute refresh doesn't reshuffle it. |
| Laptop greeting brought to M3 spec (owner, Dec 2026). Audit against §4: the 96px bar, headline-small greeting, typewriter caret and overshooting chip pop weren't M3, and the 700-weight SPC label broke §4.3. Now: small top app bar 64dp with a subtitle (title-large title, label-medium subtitle), chips at label 500. Enter motion per §4.4: title fades and rises 4px over medium4 with emphasized-decelerate, chips fade/scale from 0.92 over medium2 staggered 40ms, subtitle fades in at +120ms; all off under reduced motion. One voice per screen (§0.4 redundancy): from 840px the class card hides its "done for today" sign-off, since the subtitle already carries the remark. Option not taken: a medium flexible top app bar (112dp) on Today for more air above the greeting; it breaks the shared 64dp bar between tabs and the header tween. |
| Header pills stay non-interactive (owner, Dec 2026). Checked against the Material Web docs: type tokens match exactly (sizes, line heights, weights, tracking); Material Web has no top app bar, so m3.material.io's small top app bar is the reference. In Material Web every chip type is interactive, so the SPC and placed pills (24dp, label-medium, radius 8, no hover, ripple or focus) are a deliberate exception: status labels, not chips. Don't add hover or press states to them, and don't copy the pattern elsewhere. Options declined: make them 32dp assist chips that open the Placement desk / profile; drop them for the avatar seal alone. |
| SPC seal is a plain circle with a star (owner, Dec 2026). `--i-spc-seal` is now a round disc with a five-point star cut out (no scalloped edge). One mask, so it changes everywhere: avatar, profile badge, Placement desk, beside names in lists and chips, person sheet, Congrats banner. |
| Today footer is just "Buy me a chai" (owner, Dec 2026). The footer is one pixel-lettered link, BUY ME A CHAI with the mini cup (new M and E glyphs, same 5-row cut), in Ronny's own voice (§5). "Love this app? Leave a review" and "Send feedback" are gone from Today. Reviews still come from the one-time timed prompt and "Add yours" on the Wall of love; feedback lives in the ⋮ menu and after a 1–3 heart rating. The chai card's own title still reads BUY RONNY A CHAI. |
| "I'm bored" mixes in each person's native language (owner, Dec 2026). Each 10-tap streak: tap 1 always English, then 6 English / 2 Hindi / 2 native in shuffled slots; tap 10 still opens the game. Native language comes from the State column of the batch profile, which agreed with the group-details xlsx for 92 of 96 people in both and covers 144 of 145; the profile wins on the 4 differences. Only a per-roll language code is published (§7), not the state. Lines are romanised and in the same beats as the English script (okay → okay fine → what can I do → stop poking me …); a native speaker should check each language. The app's roll numbers are the correct ones (owner); where the profile uses a different roll for five people (Pratham Kamath, Chandrakant Narwani, Prerna Tekade, Tharani S S, Rohit Ranjan), they were matched by name and keyed by the app's roll. Don't change roster rolls to match other sheets. |
| "Rate this app" back in the ⋮ menu (owner, Dec 2026). After the Today footer became just "Buy me a chai", the only way to rate was the one-time timed prompt. A menu item under Send feedback (star icon) now opens the same hearts card any time, as source `rate`; it doesn't mark the timed prompt as shown. 4–5 hearts still lead to the review step, 1–3 to feedback. |
| Review drive: everyone sees the hearts, one follow-up (owner, Dec 2026). From 2026-12-07 (`LOVE_CAMPAIGN`) the timed prompt no longer waits for a per-device day count: everyone who hasn't reviewed gets it on their first visit, after the usual 15–40 s and never mid-class or mid-typing. Anyone who still hasn't left a review gets one follow-up 3 days later (`LOVE_FOLLOWUP_DAYS`): the hearts again if they closed it, straight to the review line if they gave 4–5 hearts. Never a third time. People who gave 1–3 hearts in the drive are sent to feedback and get no follow-up. Earlier prompt history is ignored, so people who already saw the old prompt are included; anyone who already reviewed is skipped. |
| Tracking expanded, and tracking becomes automatic (owner, Dec 2026). Added: `session_end` (on-screen seconds and per-tab time, via `sendBeacon`), visit counters and `src` on `pageview`, `perf` (load timings), `love_dismiss` (review drive drop-off), `card_tap`, `food_range`/`tt_range`/`free_range`, `fac_open`, `dir_filter`, `people_sort`, `free_cell`, `profile_open`, `unselect`, `menu_open`, `bored` (+ language on `easter_egg`), `wall_next`, `celebrate_dismiss`, `install_prompt_shown`; `error` now captures up to 3 per session. No new kind of personal data, no typed text. Standing rule added as §9.4: every change decides its tracking and ships it in the same commit, unasked. |
| App opens carry who opened them (owner, Dec 2026). The Apps Script was dropping `name`, `roll` and `extra` for `pageview`, `search`, `click` and the install events (a leftover from before attribution), so opens showed up without a person, and the visit/`src` details on `pageview` never reached the sheet. It now keeps them, like every other event. Added `resume` for returning to an app left open in the background (5+ minutes away), since phones rarely reload it. |
| Today fits one phone screen (owner, Dec 2026). Owner: the space felt badly used and the portals and chai needed a scroll. Judged with §0 and §3.2: portals are a most-days 1-tap journey, chai is an ask that must never cost daily content. On phones `layoutToday()` gives Today exactly the space above the nav: class card fixed, meal card flexes (menu in whole lines, faded), search and one row of short portal chips pinned at the bottom, chai last. Order of give when tight: menu down to one line → chai below the fold (owner OK) → normal scrolling. Review wall only when it fits. Desktop/tablet unchanged. Measured: on a 360×740 phone the essentials need 562 of 564px, so chai is below the fold and the exam chip or offline banner falls back to scrolling; 360×800 fits everything (exam week: chai drops); 393×873 and 412×915 fit everything. Tracking: `fit` and `vh` on `pageview`. Stability rules: the height is measured against the smallest viewport (`100svh`), height-only resizes under 150px (browser bars, keyboard) are ignored, the last fit is kept while Today is hidden (and recomputed for the swipe peek), and the review wall's quote has a fixed 3-line height while fitted, so nothing moves on scroll, on swipe or when quotes rotate. |
| Today fit follow-ups (owner, Dec 2026). From the final review: the Exam timetable chip gets a short label "Exams" so four chips can share a row; "Portal" becomes "Student" so it isn't confused with FMS Portal; `pageview` `fit` is now `1`/`0`/`-` so "too short" and "not a phone" are told apart (`-` was blank before); an empty Up next card is hidden instead of leaving a gap; on desktop `layoutToday()` returns at once instead of rewriting styles on every resize. Checked at 360×800 (fits, chips one row, two rows with Exams) and 1280×800 (`fit:-`). |
| Laptop header lines up with the rail (owner, Dec 2026). Owner: the desktop header sat too close to the top. Since the 64dp M3 change, the greeting started 10px from the top while the nav rail's first item starts at 44px, so the header looked pushed up against the edge. From 840px `.top-bar` is 96dp with 34dp top padding: the greeting sits at 43–87px beside the rail's Today item (44–96px), on every tab. Type stays at M3 sizes; phones keep the 64dp bar, so Today still fits one screen. |
| Trim V end-term exams published (owner, Dec 2026). `EXAMS` filled from the 16 Nov 2026 notice: 4–9 Jan 2027, morning 11:00–1:00 and afternoon 2:00–4:00. Each exam carries our subject code in `k` (DM, IF, MACR, SM, GS, IB, PM, SBM, WM, CTA; prefix match covers the A/B divisions) so "Yours" is right; subjects this batch doesn't take get `null`. Checked: no student has two exams in one slot; everyone has 3–4. Visual Analytics (VA) is not on the notice, so VA students see no VA exam. Fixes found on the way: `renderExams()` now also runs at startup, so the Today exam chip shows before a name is chosen; exam chips grow to fit long two-line names instead of overflowing a fixed 24px; the "You" tag has a 6px gap. Tracking: existing `exam_open`/`exam_tab`/`exam_blocked_noname` cover it. |
| Friends' exams from the exam card (owner, Dec 2026). The exam card already followed the person chip at the top of Classes, but nothing in the card said so. Now under the tabs: "Check a friend's exams" opens the existing person search, and the pick brings you back to the card on the friend's tab (`Arjya's`); while viewing a friend it reads "Showing Arjya's exams · Change · Back to mine". One person search, not a second one (§0.4). The tag on a friend's exams reads their first name instead of "You". The search's outside-click close now ignores the card's control, and the pick flag clears whenever the search closes, so a later pick from the top chip doesn't jump to exams. Tracking: `exam_friend` (`open`/`change`/`back`), and `view_tt` gets `from:exam`. |
| Friends' exams, UX audit fixes (owner, Dec 2026). Audit found the phone flow jumped away from the exams, focus got lost, the Today chip could open a friend's exams, and repeated name tags pushed the table off-screen. Fixed: (1) "Check a friend's exams" opens a search inside the exam card (same `whoMatches_`/`sdRowHtml` rows, hint "see their exams"); nothing scrolls. (2) After a pick, focus moves to "Back to mine" (or "Change"), Escape returns to the button, and a polite live region (`#examLive`) says "Showing Kurian George's exams" / "Showing your exams". (3) `goExams()` (the Today chip) resets to you first, since the chip is personal. (4) The name tag ("You"/"Kurian") shows only in Full Schedule; the personal tab already says whose it is. On phones the friend line wraps as label, then Change · Back to mine. The outside-tap close ignores clicks on controls the tap just re-rendered (`isConnected`). Tracking unchanged (`exam_friend`, `view_tt` `from:exam`). Seen in passing: during exams at 375×812 with a tall "In class now" card, Today falls back to scrolling (`fit:0`), as designed. |
| Exams become a Classes view (owner, Dec 2026). Owner asked whether exams should be a new page. No: the nav bar already has five destinations (M3's limit) and exams matter about two weeks a term (§3.1: seasonal features get a Today chip and live in their home destination). The real problem was reach: the card sat at the bottom of Classes. Now the Classes switch reads Timetable · Exams · Free together while `EXAMS` has entries; the Today chip and `#exams` open it with the table at the top. The person chip (already there) picks whose exams, with "Back to my exams" and an `aria-label` that says exams, so the card's own friend search, its collapsible header and "New" badge are gone (`toggleExams`, `renderExamWho`, `exw*`, `#examLive` removed). The grid/cards toggle hides in Exams. No name chosen: opens on Full Schedule, which works for anyone (a saved roll counts as a name, so `#exams` on load still opens Yours). Tracking: `view` `classes:exams` plus `exam_open`; `exam_close`, `exam_blocked_noname` and `exam_friend` retired with their controls; `view_tt` `from:exam` gone. Page about 1.7 KB lighter. |
| Exam-day Up next card (owner, Dec 2026). Owner: during exams there are no classes, so Today's class card would just say "No classes". Now, whenever you have no class left today, from the day before your first exam to your last one, the card shows your exam (`upNextExamHtml`, `myExams_`, matched to your own subject codes so it gets your class colour and code chip): "Next exam · tomorrow / in 3 days" with date and slot; on the day "Exam today · in 2h" with "Be there by 10:30" (the notice's 30 minutes early; after that, "Head to the hall now"); "Exam on now" with time left and a progress bar; the Then line gives your next exam ("2:00 pm today" for the 39 students with two in one day); after the last one, "Exams done" for that day only. Tap opens the Exams view. Checked with a faked clock across 3–10 Jan for a morning student, an afternoon student and a two-a-day student; Today still fits on a 375×812 phone (chai drops below the fold). Tracking: `card_tap` `card:exam` / `exam_done`. |
| Placement banner rebuilt as a Material 3 card (owner, Dec 2026). Audit found the fixed top banner broke M3: it covered the whole top app bar (title, ⋮, avatar) for ~19 s, scrolled its text non-stop (WCAG 2.2.2, no pause), was read 8 times by screen readers (marquee copies), ignored reduced motion (JS-driven scroll), used 700 bold and emoji. Now: a static filled card in the celebration role (`tertiary-container`, corner large) at the top of Today, Material Symbol `celebration` (hidden from screen readers), title-medium "Congrats A, B, C and N others" (weight 500) and body-medium "Final placements at … · PPOs at …" (3 companies, then "and N more"), "Show all" text button when cut, 48dp Dismiss. Dismiss remembers the set (`localStorage.celebSeen`), so it stays away until a new placement. One confetti burst from the icon per new set (`celebBurst`), in theme colours, skipped under reduced motion; the falling confetti, marquee, drag and auto-hide are removed. Same 2-day window. Card padding 12dp so Today still fits a 412×915 phone during a class (chai drops below). Note: at 375×812 and 393×873 Today already scrolls during a class while the Exams chip shows, card or not. Tracking: `celebrate_shown` (`n:`), `celebrate_expand`, `celebrate_dismiss`. |
| Congrats card comes back on every app open (owner, Dec 2026). Owner: even if people closed it, it should show again next time. Dismiss now hides it for the current visit only; no `celebSeen` is stored (old values are cleared). It still shows only within the 2-day window. The confetti burst stays once per new set of placements (`celebBurst`) so repeat opens aren't noisy. |
| Congrats card: people first, a moment for the placed, and Congratulate (owner, Dec 2026). Owner: the card should be noticed by everyone and be something the placed students feel proud of. (1) Each person is a row: initials avatar, full name in title-large (tappable, opens their profile), company as a chip, SPC seal; more than 3 people collapse to an avatar stack (+N) and "A, B, C and N others" with Show all. The card rises in once a day. (2) The placed student, on their own phone, sees "You did it, Aby!" (headline-small), "Final placement at Sleepwell Mattress", a Share button (system share sheet, or copy) and "84 classmates congratulated you"; confetti on every open for them, once per new set for everyone else. (3) Congratulate (filled, tertiary) or Congratulate all sends one `cheer` per placement per device; Apps Script dedupes in a private "Cheers" sheet (LockService) and serves counts at `?action=cheers` (cached 60 s). Each row shows its count (heart icon); the button turns into "Congratulated". The placed student can't cheer themselves (they get the hero card). Fails quietly if the counter is unreachable. Icons reuse the page's heart and check masks to stay under the size budget (122,757 B gz). Today scrolls while the card shows on most phones; it's only for the 2-day window. |
| Congrats card groups a busy day by company; page budget 128 KB (owner, Dec 2026). With more than 3 people the collapsed card now shows the companies: "8 new placements · 4 companies", avatar stack, names, then company chips biggest first with a count ("Zoetis · 3", "ADP · 3", "South Indian Bank", "+1"). Show all lists one heading per company and type ("Zoetis · Final placement", "ADP · PPO") with slim rows under it (avatar, name, count), so each company appears once and a company that took several people stands out. Chips and the company count merge PPO and final at the same company. 1–3 people keep one full row each. The announcement's role isn't shown (owner: not needed). The owner raised the gzip budget from 120 KB to 128 KB to make room. |
| Ankush P. Karwa (H058) is no longer on the SPC (owner, Dec 2026). Removed from `SPC_ROLLS`, so the seal no longer shows beside his name anywhere and he isn't on the Placement desk. 9 members now. |
| Placement: Aniket Patwari, final placement at Royal Enfield (MT – Finance), announced 14 Dec 2026 (owner, Dec 2026). Added to `sources/placements.json`; role not stored (owner: not needed). 99 placements now. On 14–15 Dec the Congrats card shows 12 people: "HCLTech · 11" and "Royal Enfield" chips. |
| Coming back after 5+ minutes away reloads the app (owner, Dec 2026). Owner: every time someone is away for more than 5 minutes, the next open should refresh. When the page becomes visible again after 5+ minutes hidden, it calls `location.reload()`; the service worker is network-first for the page, so it opens with the latest data and code (offline, the cached copy). The tab comes back from the hash, so Classes reopens on Classes; anything temporary (an open sheet, a friend's timetable, scroll position) resets, the same as any refresh. Under 5 minutes nothing changes. Tracking: `resume` is retired; the reload's `pageview` carries `away_m` and `away_tab`, so away-reloads also count as visits. |
| SPC Placement desk reach is tracked (owner, Dec 2026). Owner: SPC reach the desk by scrolling People, so how do we know they get there. New `desk_seen`: an IntersectionObserver on `#placedMetric` fires once per People visit, for SPC only, after the card has been at least 60% on screen for 1 s (`secs` since People opened, `scrolled:0|1`). No scroll positions are sent. The 1 s dwell timer is a deliberate exception to §9.4's "user actions only" rule: it only starts because the person opened People or scrolled. Scorecard line added. Checked at 412×915: on screen at open → `scrolled:0`; a 300 ms fling past → nothing; stopping on it → `secs:7;scrolled:1`; a second pass in the same visit → nothing; non-SPC → nothing. |
| Placements: Axis Bank and Royal Enfield, 15 Dec 2026 (owner, Dec 2026). Final placements at Axis Bank (CBG): Avantika Sain, Samhita Banerjee. At Royal Enfield (MT – Sales & After Sales): Dristi Mittal, Nidhi Shaw. The announcement spelled her "Drishti Mittal"; the roster has Dristi Mittal (H169), and roster spelling wins (Shrishti Mittal, H112, is a different student). Roles not stored. 103 placements now. |
| Opting out of placements (owner, Dec 2026). Mudit Mittal (H118) has opted out. New `PLACE_OPTED_OUT` (by roll, like `SPC_ROLLS`) and `placePool()`: the placement pool is the roster minus opted-out students, and every placement total uses it (Placement desk "/N placed", %, "N to go", the dim line on People, the SPC laptop greeting). He stays in the roster, timetables and People as usual; nothing on his profile says he opted out. Pool now 144: 103/144 placed, 72%, 41 to go. No tracking: no new action. |
| Founder badge and Placement desk for Ronny Jacob (owner, Dec 2026). Owner: give Ronny, the app's founder, the Placement desk, and something of his own the way SPC have a badge. `FOUNDER_ROLL = 'H096'` with `isFounder()` and `hasDesk()` (SPC or founder): the desk and `desk_seen` now use `hasDesk()`; the desk header shows his sparkle instead of the SPC seal. Badge (option A of three; B, a founder usage view with totals from Apps Script, and C, a "Made by" credit line, were set aside): a "Founder" header pill (phone and laptop), a "Founder · Made this app" profile chip that opens a short thank-you note (like the SPC chip, no stamp animation), and a four-point sparkle beside his name everywhere the SPC seal appears (lists, directory, search, person sheet), visible to everyone. All in primary / primary-container with a different shape, so it never reads as SPC (tertiary seal). He gets no SPC seal, pill or SPC laptop line. Same client-side gate as SPC (anyone choosing his name sees it). Tracking: opening the note sends `easter_egg` `founder_note` (alongside the existing `spc_note`); his desk visits count in `desk_seen`. Checked at 412×915 and 1280×800, light and dark. |
| Founder icon is a wrench (owner, Dec 2026). Owner: give Ronny a wrench, Material Design icons only. `--i-fd` is now Material Icons `build` (the wrench), replacing the hand-drawn four-point sparkle, everywhere the founder mark shows: name mark, profile chip, Placement desk header. Colours unchanged (primary). |
| Founder badge renamed Maker (owner, Dec 2026). Owner chose "Maker" over Founder, Creator, Developer and Product Manager: it says what he did without sounding like a company title, stays short as a phone pill, and can't be mistaken for a placement role next to "Placed at …" pills (Product Manager could, and "PM" reads as a time). Header pill "Maker", profile chip "Maker · Built this app", tooltips and labels "Maker of this app". Code names (`isFounder`, `.fd`, `FOUNDER_ROLL`) and the `founder_note` tracking value stay, so the data series doesn't split. |
| SPC seal is Material's `stars` icon (owner, Dec 2026). Owner: badges use Material Design icons only. `--i-spc-seal` is now Material Icons `stars` (a filled circle with a star cut out), replacing the hand-drawn disc-and-star; same look and colours, one mask so it changes everywhere (avatar, profile chip, desk header, beside names, person sheet). With the Maker wrench (`build`), both badges are now Material icons. |
| Copy name and roll number (owner, Dec 2026). The person sheet has a new first row, above the email: Material `badge` icon, "Ronny Jacob (H096)", and a Copy button (same tonal button as the email's). It copies `Name (Roll)`, the shape forms and group sign-up sheets ask for; the snackbar says "Name and roll number copied". Works for anyone's sheet, including your own (open yourself from People). Tracking: `copy` with `copy_id:self|person`. |
| Portal links removed from the profile (You) sheet (owner, Dec 2026). Owner: they're not needed there. Attendance, FMS Portal and Student Portal stay as the chip row on Today (1 tap, §3.2 #3), so the sheet is now name, roll/major/minor, badge and subjects. The `.id-actions` / `.id-att-btn` markup and styles are gone. Tracking: portal clicks now only come from `today`. |
| Copy name and roll in the You sheet (owner, Dec 2026). The person sheet's copy row now also sits in the You sheet, under roll/major/minor and any badge, full width: badge icon, "Name (Roll)", Copy. Same markup and icons (built from the person sheet's row, so the two can't drift). Tracking: `copy` `copy_id:you`. |
| Office-bearer tags (owner, Dec 2026). President Vedant Swarnkar (H134), Vice President Avantika Sain (H040), General Secretary Isha Jain (H032), Treasurer Dibyendu Das (H015), in `ROLE_ROLLS` by roll ("Isha" is Isha Jain, not Ishan Sanghavi). One icon for all four, owner's pick: Material `workspace_premium` (a rosette); the words say which role. Shown as: a header pill with short labels (President, VP, Gen Sec, Treasurer) so it fits beside a placed pill on phones, full title on hover; a full-title chip in the You sheet; a pill under the name in the person sheet; and the rosette beside their names in lists, like the SPC star and Maker wrench. Secondary colours so it never reads as SPC (tertiary) or Maker (primary). Options set aside: a ballot (`how_to_vote`) for all, and one icon per role (President and VP medals looked alike). Previewed and approved before pushing. No tracking: nothing new to tap. || Congrats card shows only the newest announcement day (owner, Dec 2026). The owner asked that the 17 Dec RHI Magnesita placements (Sanidhya Mishra, Nihal Bibikar, Riya Malik) replace the 15 Dec Axis Bank and Royal Enfield ones still inside the 2-day window. Rather than shrinking the window, `recentPlacements()` now keeps only the latest date within it, so each new batch replaces the previous one and a quiet day still shows the last batch for up to 2 days. Tracking: none added; `celebrate_shown` `n:` already counts what the card shows. |
| Everyone's classes while your name is chosen (owner, Dec 2026). The owner wanted the whole day's timetable, not only their own electives, without losing their name. A filter chip, **Everyone's**, sits beside the person chip: one tap on, one tap off, in every range and in cards and grid. Your classes keep their colour plus "You" or a ring; everyone else's are neutral, full detail (faculty, room), at full contrast. The count shows all classes; week cards also say "5 classes · 1 yours". Not saved, and opening Classes from Today always starts on your own, so CUJ 1 and 4 keep their bars. Options set aside: an entry inside the person menu (hidden, two taps, and reads as switching who you are) and a third segmented row (48dp more on phones). Wording: first built as "All classes", which the owner found could mean "all my classes"; "Everyone's" beside your name answers "whose timetable?" and matches "Showing everyone's classes". The Today class card's "All classes" link, which opens your own timetable, is now **My timetable**. Tracking: new `tt_all`. |
| Class notice card on Today (owner, Dec 2026). Owner wanted DM students told that Digital Marketing moved to Fri 18 Dec (2:00–3:30, 3:40–5:10). There's no push yet (being built separately), so this is the in-app stopgap: an M3 filled card in `secondary-container` under the congrats card, Material `event` icon, title, one line of when, "See in timetable" (opens Classes on the right day) and Dismiss. `NOTICES` in `index.html` holds one entry per notice: `subject` (shown only to students who take it), `until` (hides itself after; the DM one after 5:10 pm Fri 18 Dec) and `id`. Dismiss is remembered per device (`ntcGone`). Not shown without a chosen name. Delete stale entries from `NOTICES` when adding the next. Tracking: `notice_shown`, `notice_open`, `notice_dismiss`, each with `id:`. |
| Class notice can go to everyone (owner, Dec 2026). Owner: the DM reschedule notice should be seen by everyone, not only DM students (push is deferred). A `NOTICES` entry with `all: true` now shows to every user, with or without a chosen name; without it, only the subject's students see it. The DM entry (`dm-1812`) is `all: true`. Tracking unchanged (`notice_*`). |
| Class notice is a popup, not a Today card (owner, Dec 2026). Owner: everyone should notice it first, then close it with X or Close and see the home page. Now an M3 basic dialog (the app's `inst-overlay`/`inst-modal`): `event` icon, headline, one supporting line, the when in title-medium, actions "See in timetable" and "Close", plus an X (owner asked for it). Shown once per notice per device on open; X, Close, the scrim, Escape or See in timetable all mark it seen (`ntcPop`, a new key, so people who dismissed the old card still get the popup once). It doesn't open over another open dialog. No Back-button history entry: Chrome skips entries pushed before a user gesture, so Back would leave the app instead of closing it. The Today card and its CSS are gone. Tracking: `notice_dismiss` now says how (`by:`). |
| Notice popup opens with no ring on the X (owner, Dec 2026). Owner: no circle on the X. The ring was the focus outline: the focus manager put focus on the first button (the X), and focus given by script before any tap counts as keyboard focus, so it drew `:focus-visible`. The popup now focuses its own box (`.ntc-modal`, `tabindex=-1`, no outline), which the focus manager leaves alone; Tab still moves to X, See in timetable and Close, with their rings. |
| Notice popup shows on every app open (owner, Dec 2026). Owner: even if I open again I should see it. Closing (X, Close, scrim, Escape, See in timetable) now hides it for this visit only, like the congrats card; it comes back on the next open (a fresh launch, or the reload after 5+ min away) until `until` passes. Nothing is stored any more (`ntcPop` is cleared). It still shows once per page load, so choosing a name or switching tabs doesn't bring it back. |
| Maker placement stats, hidden (owner, Dec 2026). Owner wanted every placement stat on one page that only they reach, kept in the repo but hard to find. Design: `docs/superpowers/specs/2026-12-18-maker-placement-stats-design.md`. Choose Ronny Jacob (H096), open the You sheet, tap the Maker chip 7 times (each gap under 1.5 s; `fdTap_`, only when `isFounder()`). No hint, counter or menu item; not remembered. Tap 7 loads `m/ps.js` on demand (never shipped to anyone else; ~7 KB gzip, outside the 128 KB `index.html` budget) and opens a full-screen sheet over the You sheet: headline (placed of pool, %, to go, opted out, finals/PPOs, companies, 2+ offers, days since last), over time (weekly bars + people-placed line, by month, busiest days, weekly pace and weeks to place everyone), companies (by hires or latest; expand for people, major, date), who's placed (rate by major, minor, elective class; SPC and office bearers), the unplaced list by major, and every offer with search. It reads the page's own DATA, so no data is in the file. Back, the arrow or Escape closes it. `sw.js` fetches `/m/` network-first so it is never stale. Hidden, not secured: the repo is public and anyone can pick any name, which the owner accepted. Tracking: `maker_stats`. |
