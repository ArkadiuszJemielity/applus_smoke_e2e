import { expect } from "@playwright/test";
import { request } from "@playwright/test";

export async function activateUnitTestMode(): Promise<void> {
  console.log("Initialize AppServer's 'TEST mode' before inserting test-data");
  const requestContext = await request.newContext();
  const response = await requestContext.post(
    `${process.env.BASE_URL}/Core/unittestdata.asmx/activateUnittestmode`,
  );
  await expect(response, "Unable to activate test mode.").toBeOK();
  await requestContext.dispose();
}

export async function deleteTestData(): Promise<void> {
  const requestContext = await request.newContext();
  const response = await requestContext.post(
    `${process.env.BASE_URL}/Core/unittestdata.asmx/deleteUnitTestData`,
  );
  await expect(response, "Unable to delete test data.").toBeOK();
  await requestContext.dispose();
}

export async function stopUnitTestMode(): Promise<void> {
  const requestContext = await request.newContext();
  const response = await requestContext.post(
    `${process.env.BASE_URL}/Core/unittestdata.asmx/stopUnittestmode`,
  );
  await expect(response, "Unable to stop test mode.").toBeOK();
  await requestContext.dispose();
}

export async function flushOptionCaches(): Promise<void> {
  const requestContext = await request.newContext();
  const response = await requestContext.post(
    `${process.env.BASE_URL}/dbenv/dbenv.asmx/flushOptionCaches`,
  );
  await expect(response, "Unable to flush option caches.").toBeOK();
  await requestContext.dispose();
}

export async function startInPast(): Promise<void> {
  const requestContext = await request.newContext();
  const response = await requestContext.post(
    `${process.env.BASE_URL}/wp/aufstueli.asmx/startInPast`,
  );
  await expect(response, "Unable to start in past.").toBeOK();
  await requestContext.dispose();
}
