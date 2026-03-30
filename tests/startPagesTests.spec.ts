import {
  CrmPortalModule,
  CrmApWaySubModule,
  CrmApWayModule,
} from "@enums/crmModulesEnum";
import { MainModule } from "@enums/mainModulesEnum";
import {
  ProjektverwaltungPortalModule,
  ProjektverwaltungAPWayModule,
  ProjektverwaltungAPWaySubModule,
} from "@enums/projektverwaltungModulesEnum";
import {
  VertriebPortalModule,
  VertriebAPWayModule,
  VertriebAPWaySubModule,
} from "@enums/vertriebModulesEnum";
import {
  ProduktionPortalModule,
  ProduktionAPWayModule,
  ProduktionAPWaySubModule,
} from "@enums/produktionModulesEnum";
import {
  EinkaufPortalModule,
  EinkaufAPWayModule,
  EinkaufAPWaySubModule,
} from "@enums/einkaufModulesEnum";
import {
  MaterialwirtschaftPortalModule,
  MaterialwirtschaftAPWayModule,
  MaterialwirtschaftAPWaySubModule,
} from "@enums/materialwirtschaftModulesEnum";
// import {
//   PZEPortalModule,
//   PZEAPWayModule,
//   PZEAPWaySubModule,
// } from "@enums/pzeModulesEnum";
// import {
//   AZEPortalModule,
//   AZEAPWayModule,
//   AZEAPWaySubModule,
// } from "@enums/azeModulesEnum";
import {
  ServicePortalModule,
  ServiceAPWayModule,
  ServiceAPWaySubModule,
} from "@enums/serviceModulesEnum";
import {
  ControllingPortalModule,
  ControllingAPWayModule,
  ControllingAPWaySubModule,
} from "@enums/controllingModulesEnum";
import {
  WerkstattsteuerungPortalModule,
  WerkstattsteuerungAPWayModule,
  WerkstattsteuerungAPWaySubModule,
} from "@enums/werkstattsteuerungModulesEnum";
import { FinanzAPWaySubModule } from "@enums/finanzModulesEnum";
import {
  VerpackungPortalModule,
  VerpackungAPWayModule,
  VerpackungAPWaySubModule,
} from "@enums/verpackungModulesEnum";
import {
  StammdatenPortalModule,
  StammdatenAPWayModule,
  StammdatenAPWaySubModule,
} from "@enums/stammdatenModulesEnum";
import { HilfeAPWaySubModule } from "@enums/hilfeModulesEnum";
import { ShopAPWaySubModule } from "@enums/shopModulesEnum";
import {
  SchnittstellenPortalModule,
  SchnittstellenAPWayModule,
  SchnittstellenAPWaySubModule,
} from "@enums/schnittstellenModulesEnum";
import {
  AdministrationPortalModule,
  AdministrationAPWayModule,
  AdministrationAPWaySubModule,
} from "@enums/administrationModulesEnum";
import {
  ConfigurationToolsPortalModule,
  ConfigurationToolsAPWayModule,
  ConfigurationToolsAPWaySubModule,
} from "@enums/configurationToolsModulesEnum";
import {
  AutomotivePortalModule,
  AutomotiveAPWayModule,
  AutomotiveAPWaySubModule,
} from "@enums/automotiveModulesEnum";
import { InfoAPWaySubModule } from "@enums/infoModulesEnum";
import { test } from "@fixtures/pagesInitialization";

const crmPortalModules = Object.values(CrmPortalModule);
const crmApWaySubModules = Object.values(CrmApWaySubModule);
const crmApWayModules = Object.values(CrmApWayModule);
const vertreibPortalModules = Object.values(VertriebPortalModule);
const vertreibApWayModules = Object.values(VertriebAPWayModule);
const vertreibApWaySubModules = Object.values(VertriebAPWaySubModule);
const projektverwaltungPortalModules = Object.values(
  ProjektverwaltungPortalModule,
);
const projektverwaltungApWayModules = Object.values(
  ProjektverwaltungAPWayModule,
);
const projektverwaltungApWaySubModules = Object.values(
  ProjektverwaltungAPWaySubModule,
);
const produktionPortalModules = Object.values(ProduktionPortalModule);
const produktionApWayModules = Object.values(ProduktionAPWayModule);
const produktionApWaySubModules = Object.values(ProduktionAPWaySubModule);
const einkaufPortalModules = Object.values(EinkaufPortalModule);
const einkaufApWayModules = Object.values(EinkaufAPWayModule);
const einkaufApWaySubModules = Object.values(EinkaufAPWaySubModule);
const materialwirtschaftPortalModules = Object.values(
  MaterialwirtschaftPortalModule,
);
const materialwirtschaftApWayModules = Object.values(
  MaterialwirtschaftAPWayModule,
);
const materialwirtschaftApWaySubModules = Object.values(
  MaterialwirtschaftAPWaySubModule,
);
// const pzePortalModules = Object.values(PZEPortalModule);
// const pzeApWayModules = Object.values(PZEAPWayModule);
// const pzeApWaySubModules = Object.values(PZEAPWaySubModule);
// const azePortalModules = Object.values(AZEPortalModule);
// const azeApWayModules = Object.values(AZEAPWayModule);
// const azeApWaySubModules = Object.values(AZEAPWaySubModule);
const servicePortalModules = Object.values(ServicePortalModule);
const serviceApWayModules = Object.values(ServiceAPWayModule);
const serviceApWaySubModules = Object.values(ServiceAPWaySubModule);
const controllingPortalModules = Object.values(ControllingPortalModule);
const controllingApWayModules = Object.values(ControllingAPWayModule);
const controllingApWaySubModules = Object.values(ControllingAPWaySubModule);
const werkstattsteuerungPortalModules = Object.values(
  WerkstattsteuerungPortalModule,
);
const werkstattsteuerungApWayModules = Object.values(
  WerkstattsteuerungAPWayModule,
);
const werkstattsteuerungApWaySubModules = Object.values(
  WerkstattsteuerungAPWaySubModule,
);
const finanzApWaySubModules = Object.values(FinanzAPWaySubModule);
const verpackungPortalModules = Object.values(VerpackungPortalModule);
const verpackungApWayModules = Object.values(VerpackungAPWayModule);
const verpackungApWaySubModules = Object.values(VerpackungAPWaySubModule);
const stammdatenPortalModules = Object.values(StammdatenPortalModule);
const stammdatenApWayModules = Object.values(StammdatenAPWayModule);
const stammdatenApWaySubModules = Object.values(StammdatenAPWaySubModule);
const hilfeApWaySubModules = Object.values(HilfeAPWaySubModule);
const shopApWaySubModules = Object.values(ShopAPWaySubModule);
const schnittstellenPortalModules = Object.values(SchnittstellenPortalModule);
const schnittstellenApWayModules = Object.values(SchnittstellenAPWayModule);
const schnittstellenApWaySubModules = Object.values(
  SchnittstellenAPWaySubModule,
);
const administrationPortalModules = Object.values(AdministrationPortalModule);
const administrationApWayModules = Object.values(AdministrationAPWayModule);
const administrationApWaySubModules = Object.values(
  AdministrationAPWaySubModule,
);
const configurationToolsPortalModules = Object.values(
  ConfigurationToolsPortalModule,
);
const configurationToolsApWayModules = Object.values(
  ConfigurationToolsAPWayModule,
);
const configurationToolsApWaySubModules = Object.values(
  ConfigurationToolsAPWaySubModule,
);
const automotivePortalModules = Object.values(AutomotivePortalModule);
const automotiveApWayModules = Object.values(AutomotiveAPWayModule);
const automotiveApWaySubModules = Object.values(AutomotiveAPWaySubModule);
const infoApWaySubModules = Object.values(InfoAPWaySubModule);

const testData = [
  {
    module: MainModule.CRM,
    portalModules: crmPortalModules,
    apWayModules: crmApWayModules,
    apWaySubModules: crmApWaySubModules,
  },
  {
    module: MainModule.Vertrieb,
    portalModules: vertreibPortalModules,
    apWayModules: vertreibApWayModules,
    apWaySubModules: vertreibApWaySubModules,
  },
  {
    module: MainModule.Projektverwaltung,
    portalModules: projektverwaltungPortalModules,
    apWayModules: projektverwaltungApWayModules,
    apWaySubModules: projektverwaltungApWaySubModules,
  },
  {
    module: MainModule.Produktion,
    portalModules: produktionPortalModules,
    apWayModules: produktionApWayModules,
    apWaySubModules: produktionApWaySubModules,
  },
  {
    module: MainModule.Einkauf,
    portalModules: einkaufPortalModules,
    apWayModules: einkaufApWayModules,
    apWaySubModules: einkaufApWaySubModules,
  },
  {
    module: MainModule.Materialwirtschaft,
    portalModules: materialwirtschaftPortalModules,
    apWayModules: materialwirtschaftApWayModules,
    apWaySubModules: materialwirtschaftApWaySubModules,
  },
  // {
  //   module: MainModule.PZE,
  //   portalModules: pzePortalModules,
  //   apWayModules: pzeApWayModules,
  //   apWaySubModules: pzeApWaySubModules,
  // },
  // {
  //   module: MainModule.AZE,
  //   portalModules: azePortalModules,
  //   apWayModules: azeApWayModules,
  //   apWaySubModules: azeApWaySubModules,
  // },
  {
    module: MainModule.Service,
    portalModules: servicePortalModules,
    apWayModules: serviceApWayModules,
    apWaySubModules: serviceApWaySubModules,
  },
  {
    module: MainModule.Controlling,
    portalModules: controllingPortalModules,
    apWayModules: controllingApWayModules,
    apWaySubModules: controllingApWaySubModules,
  },
  {
    module: MainModule.Werkstattsteuerung,
    portalModules: werkstattsteuerungPortalModules,
    apWayModules: werkstattsteuerungApWayModules,
    apWaySubModules: werkstattsteuerungApWaySubModules,
  },
  {
    module: MainModule.Finanz,
    portalModules: [],
    apWayModules: [],
    apWaySubModules: finanzApWaySubModules,
  },
  {
    module: MainModule.Verpackung,
    portalModules: verpackungPortalModules,
    apWayModules: verpackungApWayModules,
    apWaySubModules: verpackungApWaySubModules,
  },
  {
    module: MainModule.Stammdaten,
    portalModules: stammdatenPortalModules,
    apWayModules: stammdatenApWayModules,
    apWaySubModules: stammdatenApWaySubModules,
  },
  {
    module: MainModule.Hilfe,
    portalModules: [],
    apWayModules: [],
    apWaySubModules: hilfeApWaySubModules,
  },
  {
    module: MainModule.Shop,
    portalModules: [],
    apWayModules: [],
    apWaySubModules: shopApWaySubModules,
  },
  {
    module: MainModule.Schnittstellen,
    portalModules: schnittstellenPortalModules,
    apWayModules: schnittstellenApWayModules,
    apWaySubModules: schnittstellenApWaySubModules,
  },
  {
    module: MainModule.Administration,
    portalModules: administrationPortalModules,
    apWayModules: administrationApWayModules,
    apWaySubModules: administrationApWaySubModules,
  },
  {
    module: MainModule.ConfigurationTools,
    portalModules: configurationToolsPortalModules,
    apWayModules: configurationToolsApWayModules,
    apWaySubModules: configurationToolsApWaySubModules,
  },
  {
    module: MainModule.Automotive,
    portalModules: automotivePortalModules,
    apWayModules: automotiveApWayModules,
    apWaySubModules: automotiveApWaySubModules,
  },
  {
    module: MainModule.Info,
    portalModules: [],
    apWayModules: [],
    apWaySubModules: infoApWaySubModules,
  },
];

test.describe(
  "Smoke tests for Start Pages",
  {
    tag: ["@smoke", "@startPage"],
  },
  () => {
    test.beforeEach(async ({ page, baseURL }) => {
      await test.step("Arrange: Navigate to APplus application", async () => {
        await page.goto(baseURL as string);
      });
    });
    testData.forEach(
      ({ module, portalModules, apWayModules, apWaySubModules }) => {
        test(
          `Verify ${module} Portal modules are visible`,
          {
            tag: [`@${module}`],
            annotation: [
              {
                type: "Description",
                description: `Verify that all portal page modules are visible in module ${module}.`,
              },
            ],
          },
          async ({ mainPage, commonStartPage, apWay }) => {
            await test.step(`Act: Open ${module} Portal and expand all sections`, async () => {
              await mainPage.openModule(module);
              await apWay.expandAllSections();
            });
            await commonStartPage.verifyPortalModulesAreVisibleByText(
              portalModules,
            );
            await apWay.verifyApWayModulesAreVisibleByTitle(apWayModules);
            await apWay.verifyApWayModulesAreVisibleByText(apWaySubModules);
          },
        );
      },
    );
  },
);
