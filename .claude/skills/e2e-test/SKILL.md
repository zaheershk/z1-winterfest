---
name: e2e-test
description: Run the Z1 Winterfest end-to-end test harness. Use after ANY change to index.html, register.js, i18n.js, schedule.js, competitions.js, theme.css, config.js or gas.js, and before committing or pushing. Checks content/translations, the festival-trail SVG, form validation, age/gender eligibility, English + Odia flows, and (live mode) real submissions to the Apps Script backend with the saved sheet rows verified and cleaned up.
---

# Z1 Winterfest e2e test process

The harness lives in `tests/e2e/` (jsdom drives the real `index.html`; no browser needed). Run it every time the app changes. Do not skip it because "it was a small edit".

## 1. Offline suite (always, no network writes)

```bash
cd tests/e2e
npm install          # first time only
node e2e.js offline
node roster-logic.js   # volunteer roster (CompetitionData tab) logic in gas.js, against a fake spreadsheet - run whenever gas.js changes
```

It must finish with `0 failed`. It checks:
- every English text has an Odia translation; every competition / schedule slot has a display name; every competition appears on the schedule; only Master Chef (both) and Ramp Walk require registration
- the festival trail shows all events at once, nothing overflows, the red "!" marker is on exactly Master Chef + Ramp Walk
- the event details card (when / where / who can join / do I need to register) for several event types
- form validation messages, duplicate / half-filled person guards, payment-proof guard
- eligibility by age and gender (3, 4, 10, 12, 15, 16, 18, 40...), in English AND Odia
- the language toggle, including the details card following the language

If something fails: fix the app (not the test) unless the requirement itself changed. If a requirement changed (new event, new age rule, new fee), update `tests/e2e/e2e.js` in the same change.

## 2. Live suite (whenever the form, payload, or `gas.js` changed)

Live mode submits real `ZZTEST...` registrations to the backend in `config.js`, reads the rows back through the test API, checks every column (Total Amount, Acknowledgement "N/A", Status, payment-proof Drive link, English event names even when the form was filled in Odia, Boys/Men / Girls/Women split), then deletes the test rows and trashed images.

Needs the test API key. **Ask the user for it; never write it to a file or commit it.** The user creates it by running `setupTestApi()` in the Apps Script editor (key appears in the execution log) after deploying the latest `gas.js` as a **new version of the same web-app deployment** that `config.js` points to.

```bash
cd tests/e2e
TEST_KEY=<key from user> node e2e.js live          # runs everything, cleans up at the end
TEST_KEY=<key from user> node e2e.js live --keep   # leave ZZTEST rows in the sheet for inspection
```

Expected: `0 failed`, and a final line confirming the sheet is back to its original row count.

Troubleshooting:
- `Invalid request format. Expected batch submission` from the test API means the deployed script is old: the user must redeploy (Deploy > Manage deployments > pencil > New version) or send the new `/exec` URL to put in `config.js`.
- `Test API is disabled` means `setupTestApi()` has not been run (or `disableTestApi()` was).

## 3. After testing

- Remind the user to run `disableTestApi()` in the Apps Script editor once testing is finished, so the test endpoints are closed during the live event.
- Real registrations are safe: cleanup only touches rows whose Name starts with `ZZTEST`.
- Do not put real names/emails in test data. Test flats are 9001-9004.

## 4. Things this harness cannot check (tell the user to eyeball them)

- The real phone layout, fonts and tap targets (open the page on a phone).
- Odia wording quality: translations in `i18n.js` should be reviewed by a native speaker.
- The UPI payment itself and the Drive folder permissions.
