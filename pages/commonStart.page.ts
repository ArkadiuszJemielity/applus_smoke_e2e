import { Page, Locator, expect, test } from "@playwright/test";

export class CommonStartPage {
  readonly page: Page;
  readonly portalModulesListSection: Locator;

  constructor(page: Page) {
    this.page = page;
    this.portalModulesListSection = this.page
      .locator("#portal-content")
      .locator("#ModulesList");
  }

  async verifyPortalModulesAreVisibleByText(
    modulesList: string[],
  ): Promise<void> {
    for (const module of modulesList) {
      await test.step(`Assert: Verify APWay module ${module} is visible`, async () => {
        const locator = this.portalModulesListSection.getByText(module, {
          exact: true,
        });
        await expect.soft(locator).toBeVisible();
      });
    }
  }
}
