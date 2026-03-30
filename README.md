# APplus Smoke E2E Tests

End-to-end (E2E) test automation suite for APplus using Playwright and TypeScript. This repository contains smoke tests and follows the Page Object Model (POM) pattern for maintainable and reliable test automation.

## Overview

This test suite provides automated end-to-end testing for the APplus application, focusing on smoke tests that verify critical user flows. Tests are written in TypeScript using Playwright Test framework, ensuring fast execution, reliable results, and useful debugging artifacts (traces, videos, screenshots).

## Prerequisites

- **Node.js**
- **npm**

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd applus_smoke_e2e
```

2. Install dependencies:

```bash
npm install
```

3. Install Playwright browsers:

```bash
npx playwright install
```

or

```bash
npx playwright install chromium
```

## Configuration

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
BASE_URL=https://your-app-url.com
# Add other environment-specific variables as needed
```

The project uses `dotenv` to load environment variables automatically.

### Playwright Configuration

The main configuration is in `playwright.config.ts`. Key settings:

- Timeout: 60 seconds per test
- Retries: 1 retry in CI, 0 locally
- Artifacts: Traces and videos are retained on failure
- Reporter: HTML report and list reporter

## Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run Tests with Specific Tags

```bash
# Run smoke tests only
npx playwright test --grep @smoke
```

### Run Tests in UI Mode

```bash
npx playwright test --ui
```

### Run Tests in Debug Mode

```bash
npx playwright test --debug
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Run Specific Test File

```bash
npx playwright test tests/example.spec.ts
```

### Run Tests in Specific Browser

```bash
npx playwright test --project=chromium
```

## Viewing Test Results

After running tests, view the HTML report:

```bash
npx playwright show-report
```

This opens the HTML report with detailed test results, traces, videos, and screenshots.

## Writing Tests

### Project Structure

```
applus_smoke_e2e/
├── tests/              # Test specifications (*.spec.ts)
│   ├── setup/         # Global setup scripts
│   └── teardown/      # Global teardown scripts
├── pages/             # Page Object Model classes (*.page.ts)
├── components/        # Component-level test specs (if used)
├── utils/             # Helper utilities and utilities
├── playwright.config.ts # Playwright configuration
└── .env               # Environment variables (not committed)
```

### Test File Template

Use this template when creating new test files:

```typescript
import { test, expect } from "@playwright/test";
import { YourPage } from "@pages/yourPage.page";

test.describe(
  "Descriptive test group name",
  {
    tag: ["@group_tags"],
  },
  () => {
    test(
      "Descriptive test name",
      {
        tag: ["@test_tags"],
        annotation: [
          {
            type: "Reference",
            description:
              "(URL to JIRA, Confluence, SRS...) https://helpdesk.applus-erp.com/browse/AS-XXXXX",
          },
          {
            type: "Description",
            description: `Brief summary of test (what, how, why).`,
          },
        ],
      },
      async ({ page }) => {
        await test.step("Arrange: Test step", async () => {
          // Setup and preparation
        });

        await test.step("Act: Test step", async () => {
          // Action being tested
        });

        await test.step("Assert: Test step", async () => {
          // Verification
        });
      },
    );
  },
);
```

### Page Object Model Template

Create page objects in the `pages/` directory:

```typescript
// pages/yourPage.page.ts
import { Page, Locator, expect } from "@playwright/test";

export class YourPage {
  readonly page: Page;
  readonly someElement: Locator;

  constructor(page: Page) {
    this.page = page;
    this.someElement = page.getByTestId("some-element");
  }

  async goto() {
    await this.page.goto("/your-route");
    await expect(this.someElement).toBeVisible();
  }

  async performAction() {
    await this.someElement.click();
  }
}
```

### Best Practices

1. **Selectors**: Prefer semantic selectors:
   - `page.getByRole()` - for buttons, links, etc.
   - `page.getByLabel()` - for form inputs
   - `page.getByPlaceholder()` - for inputs with placeholders
   - `page.getByTestId()` - for test-specific IDs
   - Avoid brittle CSS/XPath selectors

2. **Test Structure**:
   - Keep tests short (≤ ~10 steps)
   - Use `test.step()` to organize test actions
   - Follow Arrange-Act-Assert pattern

3. **Waits**:
   - Never use `waitForTimeout()`
   - Rely on locator conditions or `expect` polling
   - Use `await expect(locator).toBeVisible()` instead of manual waits

4. **Tags**:
   - Use tags like `@smoke` for test categorization
   - Tags should be grep-able and meaningful

5. **Annotations**:
   - Always include Reference (JIRA/Confluence links) and Description annotations
   - This helps with traceability and documentation

6. **Page Objects**:
   - Encapsulate locators and user-level actions
   - No low-level `page.click()` in test files
   - Prefer composition over mega-pages

7. **CI/CD**:
   - Never commit `test.only()` - CI will fail
   - Tests should be idempotent and independent where possible

## Test Execution Flow

1. **Global Setup**: Runs before all tests (activates unit test mode)
2. **Test Execution**: Tests run in parallel by default,
3. **Global Teardown**: Runs after all tests complete
4. **Artifacts**: Traces, videos, and screenshots are generated on failure

## Troubleshooting

### Tests Fail Intermittently

- Check for proper waits using `expect` assertions
- Verify selectors are stable and not timing-dependent
- Review test isolation (tests should not depend on each other)

### Browser Not Found

```bash
npx playwright install
```

### Environment Variables Not Loading

- Ensure `.env` file exists in the root directory
- Verify variable names match what's used in the code
- Check that `dotenv` is properly configured

## Contributing

When adding new tests:

1. Follow the Page Object Model pattern
2. Use semantic selectors
3. Include proper annotations and tags
4. Keep tests focused and maintainable
5. Ensure tests are idependent
