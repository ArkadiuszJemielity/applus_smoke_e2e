import { expect } from "@playwright/test";
import { test } from "@fixtures/pagesInitialization";

test.describe(
  "Smoke tests for Main Page",
  {
    tag: ["@smoke", "@mainPage"],
  },
  () => {
    test.beforeEach(async ({ page, baseURL }) => {
      await test.step("Arrange: Navigate to APplus application", async () => {
        await page.goto(baseURL as string);
      });
    });
    test(
      "Verify application page title",
      {
        annotation: [
          {
            type: "Description",
            description: `Verify that the application page loads with the correct title.`,
          },
        ],
      },
      async ({ page }) => {
        await test.step("Assert: Verify page title contains APplus", async () => {
          await expect(page).toHaveTitle(/APplus/);
        });
      },
    );

    test(
      "Verify Main Page modules are visible",
      {
        annotation: [
          {
            type: "Description",
            description: `Verify that all main page modules are visible.`,
          },
        ],
      },
      async ({ mainPage }) => {
        await mainPage.verifyMainModulesAreVisible();
      },
    );
  },
);
