import { test } from "@fixtures/pagesInitialization";
import { APWayMainModule } from "@enums/apWayMainModulesEnum";

const APWAY_MODULES = Object.values(APWayMainModule);

test.describe(
  "Smoke tests for APWay",
  {
    tag: ["@smoke", "@apWay"],
  },
  () => {
    test.beforeEach(async ({ page, baseURL }) => {
      await test.step("Arrange: Navigate to APplus application", async () => {
        await page.goto(baseURL as string);
      });
    });
    test(
      "Verify APWay modules are visible",
      {
        annotation: [
          {
            type: "Description",
            description: `Verify that all APWay modules are visible.`,
          },
        ],
      },
      async ({ apWay }) => {
        await test.step("Act: Open APWay", async () => {
          await apWay.openApWay();
        });
        await apWay.verifyApWayModulesAreVisibleByText(APWAY_MODULES);
      },
    );
  },
);
