# nurse-schedule-e2e

Proof of Concept (PoC) Android E2E test automation framework for **Nexuzhealth Nurse** (`pro.nexuzhealth.hn`), built with **WebdriverIO v9**, **Appium 2.x (`UiAutomator2`)**, **JavaScript (CommonJS)**, **Page Object Model (POM)**, **Axios** API layer, and **Allure** reporting.

> **Status:** Early PoC / architectural foundation created without internal app credentials or staging API access. Current API services, selectors, and smoke spec serve as reference templates ready to be mapped to live endpoints and authenticated flows once team access is granted.

---

## Architecture & Design Decisions

- **Production Flutter App Strategy (`UiAutomator2` + Accessibility IDs):** Nexuzhealth Nurse is built with Flutter. On production builds without debug flags, elements are exposed primarily via Flutter `Semantics` as Android `content-desc` attributes. Page Objects therefore prioritize Accessibility IDs (`~accessibility-id`) and native Android selectors.
- **Session Preservation (`noReset: true`):** Healthcare apps commonly rely on eID, PIN, or 2FA authentication. Configuring `appium:noReset: true` preserves the authenticated app state on the emulator/device across test runs instead of wiping app data each session.
- **Hybrid API + UI Testing:** An Axios layer (`src/api/`) with a Bearer token request interceptor supports deterministic test data seeding (`before`) and cleanup (`after`) via backend endpoints, keeping UI tests focused, fast, and independent.
- **Security & Healthcare Data Hygiene:**
  - Secrets, tokens, and environment-specific values live exclusively in `.env` (excluded via `.gitignore`).
  - Only `.env.example` with safe placeholders is committed.
  - Designed for synthetic/test accounts only—no real patient data or PII should ever be stored in this repository.

---

## Project Structure

```text
nurse-schedule-e2e/
├── config/
│   ├── wdio.shared.conf.js        # Base WDIO config (Mocha, Spec & Allure reporters, Appium service, failure screenshots)
│   └── wdio.android.conf.js       # Android UiAutomator2 capabilities (noReset: true)
├── src/
│   ├── api/
│   │   ├── client/
│   │   │   └── apiClient.js       # Axios instance with Bearer token interceptor & error logging
│   │   └── services/
│   │       └── ShiftService.js    # Reference service for test data seeding & cleanup
│   └── pageobjects/
│       └── ShiftCalendarScreen.js # Reference Page Object Model using native/Accessibility ID selectors
├── test/
│   └── specs/
│       └── smoke/
│           └── shiftSwap.spec.js  # Reference hybrid API-seed + UI-verify smoke spec
├── .env.example                   # Environment variable template (safe to commit)
├── .gitignore                     # Ignores node_modules, .env, allure-results, allure-report, logs
└── package.json                   # Scripts and dependencies
```

---

## Prerequisites

- **Node.js** v18+ and `npm`
- **Java JDK** (17 or 21 recommended) with `JAVA_HOME` configured
- **Android SDK** with `ANDROID_HOME` configured (`platform-tools` / `adb`, and an Android emulator or physical device)
- **Appium 2.x** with the `uiautomator2` driver:
  ```bash
  npm install -g appium
  appium driver install uiautomator2
  ```
- **Nexuzhealth Nurse** (`pro.nexuzhealth.hn`) installed on the target Android emulator or device

---

## Setup & Usage

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create your local `.env` file:**
   ```bash
   cp .env.example .env
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env`)*

   Review `.env` and fill in your local values (never commit `.env`).

3. **Verify the launch activity on your emulator/device:**
   ```bash
   adb shell cmd package resolve-activity --brief pro.nexuzhealth.hn
   ```
   Update `APP_ACTIVITY` in `.env` if it differs from `.MainActivity`.

4. **Run the Android test suite:**
   ```bash
   npm run test:android
   ```

---

## Reporting

- **Console:** `spec` reporter outputs step-by-step execution results directly in the terminal.
- **Allure:** Results are written to `allure-results/`. An `afterTest` hook in `config/wdio.shared.conf.js` automatically captures and attaches a screenshot whenever a test fails.
- To view the report locally:
  ```bash
  npx allure serve allure-results
  ```

---

## PoC Roadmap & Next Steps

### Phase 1 — Foundation & Pre-Auth PoC *(current)*
- [x] WebdriverIO v9 + Appium 2.x (`UiAutomator2`) CommonJS project scaffold
- [x] Axios API client with Bearer token interceptor and error logging
- [x] Reference Page Object Model and hybrid API + UI smoke spec
- [x] Allure reporting with automatic failure screenshots and `.gitignore` hygiene
- [ ] Local Android emulator verification and `APP_ACTIVITY` confirmation for `pro.nexuzhealth.hn`
- [ ] Pre-auth smoke tests against the public Play Store build (UI inspection via `adb` / Appium Inspector)

### Phase 2 — Team Integration *(once internal access is granted)*
- [ ] Replace reference endpoints in `src/api/services/` with live staging/test API contracts
- [ ] Update Page Objects and specs to reflect real authenticated home-nurse flows (visits/rounds, patient files, care registrations)
- [ ] Add CI workflow (e.g., GitHub Actions) with encrypted secrets and Allure report publishing
