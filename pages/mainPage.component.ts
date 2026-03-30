import { Page, Locator, expect, test } from "@playwright/test";
import { MainModule } from "@enums/mainModulesEnum";

const APWAY_MODULES = Object.values(MainModule);
export class MainPageComponent {
  readonly page: Page;
  readonly modulesListSection: Locator;

  constructor(page: Page) {
    this.page = page;
    this.modulesListSection = this.page.locator("#ModulesList");
  }

  async verifyMainModulesAreVisible(): Promise<void> {
    for (const module of APWAY_MODULES) {
      await test.step(`Assert: Verify APWay module ${module} is visible`, async () => {
        const locator = this.modulesListSection.getByText(module, {
          exact: true,
        });
        await expect.soft(locator).toBeVisible();
      });
    }
  }

  async openModule(module: MainModule) {
    const locator = this.modulesListSection.getByText(module, { exact: true });
    await locator.click();
  }
}
