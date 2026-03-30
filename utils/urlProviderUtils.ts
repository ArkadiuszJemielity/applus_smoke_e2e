export function resolveWebServerUrl(): string {
  const url = process.env.CI_URL || process.env.BASE_URL;

  if (!url || url.trim() === "") {
    throw new Error(
      "Neither CI_URL nor BASE_URL environment variable is set. ",
    );
  }
  return url;
}
