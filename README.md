# PW Practice App

An Angular 14 admin dashboard (based on [ngx-admin](https://github.com/akveo/ngx-admin) by Akveo) paired with a **Playwright end-to-end test suite** for practicing UI automation.

## Tech Stack

- **Angular 14** — frontend framework
- **Nebular 10** — UI component library (themes, auth, layout)
- **Playwright 1.58+** — E2E test runner
- **Faker.js 10** — test data generation
- **Charting**: ECharts, Chart.js, ngx-charts
- **UI extras**: Bootstrap, Leaflet, ng2-smart-table, Font Awesome, Eva Icons

## Quick Start

```bash
npm install
npm start          # serves at http://localhost:4200
```

## Running Tests

```bash
npx playwright test                 # headless
npx playwright test --headed        # with browser UI
npx playwright test --ui            # Playwright UI mode
npx playwright show-report          # view HTML report
```

The Playwright config auto-starts the Angular dev server before tests (`reuseExistingServer: true` to avoid restarting on re-runs).

## Test Structure

```
tests/
├── FirstStep.spec.ts          # Intro test: navigating auth forms, extracting values
├── uiComponents.spec.ts       # Main test suite: inputs, radios, checkboxes, dropdowns,
│                              # tooltips, dialogs, smart tables, date pickers, temperature dragger
└── usePageObject.spec.ts      # Demonstrates Page Object Model with faker-generated data

page-Object/
├── helperBase.ts              # Base class (wraps Playwright Page)
├── pageManager.ts             # Facade that instantiates all page objects
├── navigationPage.spec.ts     # Sidebar navigation helpers
├── loginForm.ts               # Login form actions (grid & inline forms)
└── datepickRangePage.ts       # Date picker actions (single & range selection)
```

All tests run against Chromium, Firefox, and WebKit (fully parallel).

## Angular App Structure

```
src/
├── app/
│   ├── @core/                 # Singleton services, data interfaces, mock data
│   ├── @theme/                # Layouts, shared components, styles, pipes
│   ├── pages/                 # Lazy-loaded feature modules
│   │   ├── dashboard/         # IoT Dashboard (charts, status cards, maps)
│   │   ├── forms/             # Form layouts, datepicker
│   │   ├── modal-overlays/    # Dialog, window, popover, toastr, tooltip
│   │   ├── extra-components/  # Calendar, form inputs
│   │   ├── charts/            # ECharts demos
│   │   └── tables/            # Smart Table, Tree Grid
│   └── auth/                  # Nebular auth (login, register, password reset)
└── environments/              # Dev & prod configs
```

### Routing

| Path | Module | Description |
|------|--------|-------------|
| `/auth/login` | `NbAuthModule` | Login page |
| `/pages/iot-dashboard` | `DashboardModule` | Main dashboard (default) |
| `/pages/forms/layouts` | `FormsModule` | Form layouts |
| `/pages/forms/datepicker` | `FormsModule` | Date picker |
| `/pages/modal-overlays/*` | `ModalOverlaysModule` | Dialogs, tooltips, toasts |
| `/pages/tables/smart-table` | `TablesModule` | ng2-smart-table |

### Theme Switching

Four built-in Nebular themes: **Light**, **Dark**, **Cosmic**, **Corporate**. Switch via the header dropdown (also tested in `uiComponents.spec.ts`).

## What's Covered by Tests

| Feature | Test File |
|---------|-----------|
| Auth form value extraction | `FirstStep.spec.ts` |
| Input fields & validation | `uiComponents.spec.ts` |
| Radio buttons & checkboxes | `uiComponents.spec.ts` |
| Theme switching (4 themes) | `uiComponents.spec.ts` |
| Tooltips | `uiComponents.spec.ts` |
| Dialog boxes | `uiComponents.spec.ts` |
| Smart Table (CRUD, pagination, filter) | `uiComponents.spec.ts` |
| Date range picker | `uiComponents.spec.ts` |
| Temperature dragger | `uiComponents.spec.ts` |
| Page Object Model pattern | `usePageObject.spec.ts` |
| Login forms (grid & inline) | `usePageObject.spec.ts` |
| Date picker via POM | `usePageObject.spec.ts` |

## Scripts

| Command | Action |
|---------|--------|
| `npm start` | Start Angular dev server |
| `npm run ng` | Angular CLI proxy |
| `npx playwright test` | Run all E2E tests |
| `npx playwright test --grep "keyword"` | Run tests matching keyword |

## CI

Retries: 2 on CI, 1 locally. Workers: 1 on CI, auto locally. Trace captured on first retry failure.
