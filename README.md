
# Week 6 - Playwright E2E Testing

## Project Overview
This project contains automated end-to-end tests for the Sauce Demo website using Playwright and TypeScript.

The tests cover authentication, cart functionality, and checkout workflows.

## Technologies
- Playwright
- TypeScript
- Node.js

## Installation

Clone the repository:

```bash
git clone https://github.com/mennaahanyy/week6.git
cd week6
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run tests in Firefox:

```bash
npx playwright test --project=firefox
```

## Test Coverage

### E2E-601: Authentication
- Successful login
- Locked-out user rejection
- Invalid password
- Required username validation
- Required password validation
- Logout

### E2E-602: Cart and Checkout
- Add a product to the cart
- Validate required checkout fields
- Verify order summary, subtotal, tax, and total
- Complete checkout successfully

## Playwright Configuration
- Browsers: Chromium and Firefox
- HTML reporter enabled
- Trace collection: `on-first-retry`
- Fully parallel test execution
- Each test uses an isolated browser context by default.

## Regression Execution Results

| Execution | Result |
|---|---|
| Chromium | 12 passed |
| Firefox | 12 passed |
| Full suite - Run 1 | 24 passed |
| Full suite - Run 2 | 24 passed |

No test failures were observed during these executions.

## HTML Report

Generate and open the HTML report:

```bash
npx playwright show-report
```

## Known Limitations
- Tests use the public Sauce Demo website.
- Test results may depend on the availability of the external website.
- Traces are collected on the first retry; no retries are configured for local runs by default.
