import { Page, Locator, expect, test } from "@playwright/test";

export class APWayComponent {
  readonly page: Page;
  // General
  readonly apwayHeader: Locator;
  readonly apwayBody: Locator;
  readonly apwayButton: Locator;
  readonly expandSectionsButtons: Locator;
  readonly firstModule: Locator;

  constructor(page: Page) {
    this.page = page;
    this.apwayHeader = page.locator("#navHeader");
    this.apwayBody = page
      .locator("#moduleList")
      .or(page.locator("#navContent"));
    this.apwayButton = this.page.locator(".dropdownIndicator");
    this.expandSectionsButtons = this.apwayBody.locator(".s");
    this.firstModule = this.apwayBody.locator("ul li").first();
  }

  async openApWay(): Promise<void> {
    await expect(this.firstModule).toBeVisible();
    await this.apwayButton.click();
    await expect(this.apwayHeader).toHaveClass(/open/);
  }

  async verifyApWayModulesAreVisibleByText(
    modulesList: string[],
  ): Promise<void> {
    for (const module of modulesList) {
      await test.step(`Assert: Verify APWay module ${module} is visible `, async () => {
        const locator = this.apwayBody
          .getByText(module, { exact: true })
          .first();
        await expect.soft(locator).toBeVisible({ timeout: 1000 });
      });
    }
  }

  async verifyApWayModulesAreVisibleByTitle(
    modulesList: string[],
  ): Promise<void> {
    for (const module of modulesList) {
      await test.step(`Assert: Verify APWay module ${module} is visible `, async () => {
        const locator = this.apwayBody
          .getByTitle(module, { exact: true })
          .first();
        await expect.soft(locator).toBeVisible({ timeout: 1000 });
      });
    }
  }

  async expandAllSections(): Promise<void> {
    await expect(this.firstModule).toBeVisible();
    const expandButtons = await this.expandSectionsButtons.all();
    for (const button of expandButtons) {
      await button.dispatchEvent("click");
    }
  }
}
