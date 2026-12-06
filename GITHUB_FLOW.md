# GitHub flow

One repo, one branch. **`nmims-class-schedule` (`main`) is the live site.** The old staging repo (`nmims-class-schedule-staging`) was retired in Dec 2026: it only caused mirror failures for a single-developer project.

| Repo | Branch | URL | Purpose |
|---|---|---|---|
| `nmims-class-schedule` | `main` | https://ronny-jacob.github.io/nmims-class-schedule/ | Live site (Pages). Auto-updated by the timetable bot. |

## Workflows

| File | Trigger | What it does |
|---|---|---|
| `check-timetable.yml` | cron (hourly, 8 AM – 11 PM IST) + every-minute Apps Script on Saturday | IMAP-fetch the latest timetable, regenerate `data.json` + `index.html`, commit, push, dispatch the Pages deploy. |
| `deploy-pages.yml` | push to main | Bump SW cache version, deploy to GitHub Pages. |
| `deploy-apps-script.yml` | push to `google-apps-script/**` | Push Apps Script code to the analytics project. |
| `deploy-mail-watch.yml` | push to `mail-watch/**` | Push the every-minute trigger script. |

## Normal flows

### Automatic: timetable arrives

```
sadashiv@nmims.edu → Outlook → Gmail (IMAP) → check-timetable.yml
                                       ↓
                  rebuild data.json + index.html (extract.py)
                                       ↓
            commit + push to main → deploy-pages.yml → Pages (live)
```

### Manual: edit any file

1. Pull `main` first (the bot pushes to it).
2. For anything risky, work on a branch and test locally; merge to `main` when happy.
3. Push to `main`. `deploy-pages.yml` publishes it.

## Secrets

| Secret | Used for |
|---|---|
| `STUDENT_LIST_B64`, `LAST_YEAR_LIST_B64` | Roster xlsx (decoded at CI run-time, never committed). |
| `IMAP_USER`, `IMAP_PASS`, `IMAP_LOOKBACK_DAYS` | Gmail IMAP for timetable bot. |
| `CLASP_CREDS`, `CLASP_SCRIPT_ID`, `CLASP_DEPLOYMENT_ID` | Apps Script (analytics) deployment. |
| `MAIL_WATCH_CLASP_*` | Apps Script (mail watch) deployment. |

## Branch protection

Do **not** require PRs or reviews on `main`: the bot pushes directly with `contents: write`.
