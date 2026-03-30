import { APWayComponent } from "@pages/APWay.component";
import { MainPageComponent } from "@pages/mainPage.component";
import { test as base, Page } from "@playwright/test";
import { CommonStartPage } from "@pages/commonStart.page";

type pages = {
  commonStartPage: CommonStartPage;
};

type components = {
  apWay: APWayComponent;
  mainPage: MainPageComponent;
};

function initializePageObject<T>(
  fixtureConstructor: new (page: Page) => T,
): (args: { page: Page }, use: (value: T) => Promise<void>) => Promise<void> {
  return async ({ page }, use) => {
    const fixture = new fixtureConstructor(page);
    await use(fixture);
  };
}

const testFixtures = base.extend<pages & components>({
  apWay: initializePageObject(APWayComponent),
  mainPage: initializePageObject(MainPageComponent),
  commonStartPage: initializePageObject(CommonStartPage),
});

export const test = testFixtures;
