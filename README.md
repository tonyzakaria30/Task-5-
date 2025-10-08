# Task 5 — Evernote UI Automation (Cypress + JS + POM)

This project automates the Evernote login and note scenarios required by Task 5.

## Tech
- Cypress 13 (JavaScript)
- Page Object Model (POM)
- Base URL: https://accounts.evernote.com/login
- GUI first (Cypress runner)

## Scenarios
1. Unsuccessful login (invalid credentials)
2. Successful login (valid credentials)
3. Login → create note → logout
4. Login again → verify note exists

## Run (GUI)
```bash
npm install
npm run open
```

## Headless (optional)
```bash
npm run run:headless
```

> **Security Note:** Credentials are stored in `cypress/support/constants.js` because you requested static storage. If you later publish anywhere, remove or externalize them.
