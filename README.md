# Framework_AI

Playwright and TypeScript automation framework for the TutorialsNinja web application.

## Project Structure

```text
Framework_AI/
├── fixtures/                 # Custom Playwright fixtures
├── pages/                    # Page Object classes
├── prompts/                  # Automation and web test requirements
├── testdata/                 # JSON, CSV, and Excel test data
├── tests/
│   └── web/                  # Web UI test specifications
├── utils/                    # Faker, data-reader, helper, and reporter utilities
├── custom-report/            # Custom HTML report output
├── reports/                  # HTML and JUnit reports
├── .env                      # Environment configuration
├── playwright.config.ts      # Playwright configuration
└── package.json
```

## Prerequisites

- Node.js
- npm
- Playwright Chromium browser

## Installation

```powershell
npm install
npx playwright install chromium
```

## Configuration

Configure the application URL and environment values in `.env`:

```text
WEB_APP_URL=https://tutorialsninja.com/demo/
APP_EMAIL=your_email
APP_PASSWORD=your_password
```

Do not commit real credentials.

## Running Tests

Run the complete web suite:

```powershell
npx playwright test tests/web
```

List discovered tests:

```powershell
npx playwright test tests/web --list
```

Run a specific spec:

```powershell
npx playwright test tests/web/tutorialsninja-web.spec.ts
npx playwright test tests/web/login-data-driven.spec.ts
```

Run tests by tag:

```powershell
npx playwright test --grep "@sanity"
npx playwright test --grep "@datadriven"
npx playwright test --grep "@end-to-end"
```

The default configuration runs tests tagged `@master` in Chromium.

## Web Test Coverage

- User registration
- Valid login
- Invalid login
- Logout
- Product search
- Add product to cart
- End-to-end registration, login, search, and cart flow
- Data-driven login testing using `testdata/tn_logindata.json`

## Framework Conventions

- Web tests use custom fixtures from `fixtures/pageFixtures.ts`.
- Page-specific interactions are implemented under `pages/`.
- Test data is loaded through utilities in `utils/`.
- Test titles include tags such as `@master`, `@sanity`, `@regression`, and `@web`.
- Repeated business flows use test steps and Playwright auto-waiting.

## Reports

After a test run, reports may be generated in:

- `reports/`
- `custom-report/`
- `test-results/`
- `allure-results/`
