# nurse-schedule-e2e

[![BDD Dry-Run & Config Check](https://github.com/akokkin/nurse-schedule-e2e/actions/workflows/bdd-check.yml/badge.svg)](https://github.com/akokkin/nurse-schedule-e2e/actions/workflows/bdd-check.yml)
[![Android E2E Tests](https://github.com/akokkin/nurse-schedule-e2e/actions/workflows/android-e2e.yml/badge.svg)](https://github.com/akokkin/nurse-schedule-e2e/actions/workflows/android-e2e.yml)
[![Live Allure Report](https://img.shields.io/badge/Allure-Live%20Report-brightgreen)](https://akokkin.github.io/nurse-schedule-e2e/)

Proof of Concept (PoC) Android E2E test automation framework for **Nexuzhealth Nurse** (`pro.nexuzhealth.hn`), built with **WebdriverIO v9**, **Appium 3 (`UiAutomator2`)**, **JavaScript (CommonJS)**, **BDD with Cucumber/Gherkin**, **Page Object Model (POM)**, **Axios** API layer, and **Allure** reporting.

> **Status:** Working PoC with **live pre-auth BDD scenarios** verified on Android emulator (`welcomeScreen.feature` and negative SSO `login.feature`). The Axios API layer (`ShiftService`, `ShiftCalendarScreen`, and `@template` `shiftSwap.feature`) serves as a reference architecture ready to be wired to live staging endpoints once internal team access is granted.

---

## Architecture & Design Decisions

- **Production Flutter App Strategy (`UiAutomator2` + Semantics IDs):** Nexuzhealth Nurse is built with Flutter. On production builds without debug flags, elements expose raw Flutter `Semantics` `resource-id` values (without the `<package>:id/` prefix) alongside `content-desc`. Page Objects therefore use `~accessibility-id`, `UiSelector().resourceId("...")`, and XPath parent button predicates where `enabled` lives on the parent `android.widget.Button`. The hosted SSO sign-in page (`sso.nexuzhealth.pro`) opens in a Chrome Custom Tab whose elements are also exposed natively, so `UiSelector` works without switching to a WebView context.
- **Session Preservation (`noReset: true`):** Healthcare apps commonly rely on eID, PIN, or 2FA authentication. Configuring `appium:noReset: true` preserves the authenticated app state on the emulator/device across test runs instead of wiping app data each session.
- **BDD only (Cucumber):** Test cases are written as Gherkin `.feature` files in `test/features/` so QA and non-developers can read and author them. Step definitions in `test/step-definitions/` are thin and delegate to Page Objects, so selectors live in one place.
- **Hybrid API + UI Testing:** An Axios layer (`src/api/`) with a Bearer token request interceptor supports deterministic test data seeding (`Given` steps) and cleanup (`After` hooks) via backend endpoints, keeping UI tests focused, fast, and independent.
- **Security & Healthcare Data Hygiene:**
  - Secrets, tokens, and environment-specific values live exclusively in `.env` (excluded via `.gitignore`).
  - Only `.env.example` with safe placeholders is committed.
  - Designed for synthetic/test accounts only—no real patient data or PII should ever be stored in this repository.

---

## Project Structure

```text
nurse-schedule-e2e/
├── .github/
│   └── workflows/
│       ├── bdd-check.yml          # Fast push/PR check: BDD dry-run & WDIO config validation
│       └── android-e2e.yml        # Manual Android emulator E2E run + Allure report artifact
├── .vscode/
│   ├── settings.json              # Official Cucumber extension config (features & glue paths)
│   └── extensions.json            # Recommended extension (CucumberOpen.cucumber-official)
├── config/
│   ├── wdio.shared.conf.js        # Base WDIO config (Cucumber, Spec & Allure reporters, Appium service, failure screenshots)
│   └── wdio.android.conf.js       # Android UiAutomator2 capabilities (noReset: true)
├── src/
│   ├── api/
│   │   ├── client/
│   │   │   └── apiClient.js       # Axios instance with Bearer token interceptor & error logging
│   │   └── services/
│   │       └── ShiftService.js    # Reference service for test data seeding & cleanup
│   └── pageobjects/
│       ├── WelcomeScreen.js       # Real Page Object for Nexuzhealth Nurse pre-auth screen, popup menu & security dialog
│       ├── SsoLoginScreen.js      # Real Page Object for sso.nexuzhealth.pro Chrome Custom Tab login page
│       └── ShiftCalendarScreen.js # Reference Page Object Model for future authenticated flows
├── test/
│   ├── features/
│   │   ├── welcomeScreen.feature  # Live pre-auth scenarios (@smoke @preauth)
│   │   ├── login.feature          # Negative login scenario against SSO (@smoke @preauth @login @negative)
│   │   ├── failingDemo.feature    # Intentional failure to verify Allure screenshots (@demo-fail, excluded by default)
│   │   └── shiftSwap.feature      # Hybrid API-seed + UI-verify template (@template, excluded by default)
│   └── step-definitions/
│       ├── welcomeScreen.steps.js # Steps and hooks for the welcome screen
│       ├── login.steps.js         # Steps for the SSO negative login scenario
│       └── shiftSwap.steps.js     # Template steps using ShiftService
├── scripts/
│   ├── bdd-check.js               # Offline Cucumber dry-run validator (--strict, usage table)
│   └── ci-run-android.sh          # CI entrypoint: APK install, ANR suppression, tests & diagnostics
├── .appium/                       # Local isolated Appium driver home (gitignored)
├── .env.example                   # Environment variable template (safe to commit)
├── .gitattributes                 # Forces LF line endings for shell scripts
├── .gitignore                     # Ignores node_modules, .env, .appium, allure-results, allure-report, logs
├── eslint.config.js               # ESLint flat config (CommonJS + WebdriverIO/Appium globals)
├── jsconfig.json                  # Path alias support (#pages/*, #api/*) for VS Code IntelliSense
└── package.json                   # Scripts and dependencies
```

---

## Prerequisites

- **Node.js** v18+ and `npm`
- **Java JDK** (17 or 21 recommended) with `JAVA_HOME` configured
- **Android SDK** with `ANDROID_HOME` configured (`platform-tools` / `adb`, and an Android emulator or physical device)
- **Project-local Appium** (included in `devDependencies`) with its isolated driver home in `.appium/` (gitignored)
- **Nexuzhealth Nurse** (`pro.nexuzhealth.hn`) installed on the target Android emulator or device

---

## Setup & Usage

1. **Install dependencies and the compatible `uiautomator2` driver:**
   ```bash
   npm install
   npm run appium:install-drivers
   ```
   Drivers are installed into the repo-local `.appium/` directory so your global Appium setup is never affected.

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
   Confirmed launch activity for `pro.nexuzhealth.hn`: `io.flutter.embedding.android.FlutterActivity`.

4. **Run the Android BDD suite:**
   ```bash
   npm run test:android           # all scenarios except @template and @demo-fail
   npm run test:android:smoke     # only scenarios tagged @smoke
   npm run test:android:demo-fail # intentional failure to verify Allure failure screenshots
   npm run bdd:check              # dry-run check for undefined, duplicate/ambiguous, or unused steps without emulator
   npm run lint                   # ESLint check across JS files
   ```
   Any tag expression works, e.g. `npx wdio run ./config/wdio.android.conf.js --cucumberOpts.tags="@template"` for the API-seeded template (needs staging access).

---

## Reporting

- **Console:** `spec` reporter outputs step-by-step execution results directly in the terminal.
- **Allure:** Results are written to `allure-results/`. An `afterStep` hook in `config/wdio.shared.conf.js` automatically captures and attaches a screenshot whenever a step fails. Allure shows Features, Scenarios and Steps.
- To view the report locally (needs `JAVA_HOME`):
  ```bash
  npm run allure:serve                          # generate and open in the browser
  npm run allure:generate && npm run allure:open # or keep a static copy in allure-report/
  ```
  Results from older runs stay in `allure-results/` until you delete the folder, so remove it before a run if you want a report of that run only.

---

## CI / GitHub Actions

Two workflows are included under `.github/workflows/`:

1. **`BDD Dry-Run & Config Check` (`bdd-check.yml`)**
   - Runs automatically on every `push` to `main`, every `pull_request`, and manually via `workflow_dispatch`.
   - Requires **no secrets** and **no emulator**: runs `npm run lint` (ESLint), `npm run bdd:check` (catches undefined, ambiguous/duplicate, and unused steps), and verifies `config/wdio.android.conf.js` loads cleanly.

2. **`Android E2E Tests` (`android-e2e.yml`)**
   - Triggered **manually** from the GitHub **Actions** tab (`workflow_dispatch`) with selectable inputs:
     - `cucumber_tags` (`not @template and not @demo-fail`, `@smoke`, `@preauth`, `@login`, `@demo-fail`)
     - `api_level` (`34`, `35`)
   - **Required secret:** `ANDROID_APK_URL` — a downloadable URL to an `.apk` (or split-APK `.zip`) build of `pro.nexuzhealth.hn`. A headless CI emulator cannot sign in interactively to the Google Play Store. Optional secrets `API_BASE_URL` and `API_BEARER_TOKEN` are also wired in for Phase 2 staging API runs.
   - Uploads **`allure-report-<run_number>`** (14-day retention) and **`appium-logs-<run_number>`** (7-day retention) as downloadable workflow artifacts even when tests fail.
   - **Live HTML Allure hosting (GitHub Pages):** A follow-up `deploy-report` job automatically publishes the generated Allure HTML report to GitHub Pages and adds the direct URL to the workflow **Summary** for immediate browser viewing.
     - One-time setup: go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
     - *Note:* On GitHub Free, Pages requires a **Public** repository. If the repository stays **Private** on a Free plan, `deploy-report` is marked `continue-on-error: true` so the run stays usable and the team can still download **`allure-report-<run_number>`** directly from the run's Artifacts.

---

## PoC Roadmap & Next Steps

### Phase 1 — Foundation & Pre-Auth PoC *(current)*
- [x] WebdriverIO v9 + Appium 3 (`UiAutomator2`) CommonJS project scaffold (isolated `.appium/`)
- [x] Axios API client with Bearer token interceptor and error logging
- [x] Reference Page Object Model and hybrid API + UI feature template
- [x] Allure reporting with automatic failure screenshots and `.gitignore` hygiene
- [x] Local Android emulator verification and `APP_ACTIVITY` confirmation (`io.flutter.embedding.android.FlutterActivity`)
- [x] Pre-auth smoke & negative login scenarios against the public Play Store build (`welcomeScreen.feature` + `login.feature` — 4/4 scenarios, 24 steps passing on `emulator-5554`)
- [x] Intentional failure demo verifying Allure screenshot attachment (`failingDemo.feature`, excluded by default via `@demo-fail`)
- [x] BDD-only Cucumber/Gherkin workflow, offline `bdd:check` script, and `#pages/*` / `#api/*` path aliases

### Phase 2 — Team Integration *(once internal access is granted)*
- [ ] Replace reference endpoints in `src/api/services/` with live staging/test API contracts
- [ ] Update Page Objects and feature files to reflect real authenticated home-nurse flows (visits/rounds, patient files, care registrations)
- [x] Add CI workflows (GitHub Actions) for BDD dry-run checks, manual Android emulator runs, and Allure report artifacts
- [x] Configure `ANDROID_APK_URL` secret in GitHub and verify live 4/4 green CI run with hosted Allure report (`https://akokkin.github.io/nurse-schedule-e2e/`)
