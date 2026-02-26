import { test, chromium } from "@playwright/test";
import { MicrosoftTeamsPage } from "./../pages/microsoft-teams-page";
import config from "./../config.json";

const GOOGLE_CHROME_PROFILE_PATH = config.google_chrome_profile_path;
const PROFILE = config.profile;

test("Call test", async () => {
  const context = await chromium.launchPersistentContext(GOOGLE_CHROME_PROFILE_PATH, {
    headless: false,
    channel: "chrome", // Use local installed Chrome,
    args: [`--profile-directory=${PROFILE}`],
  });
  const page = await context.newPage();
  const microsoftTeamsPage = new MicrosoftTeamsPage(page);
  await microsoftTeamsPage.navigateDashboardPage();
  await microsoftTeamsPage.navigateCallsScreen();
  await microsoftTeamsPage.createCall("8775485022");
  await page.waitForTimeout(10000);
  await microsoftTeamsPage.dialpadCall("4");
  await page.waitForTimeout(10000);
  await microsoftTeamsPage.dialpadCall("112110672");
  await page.waitForTimeout(10000);
  await microsoftTeamsPage.dialpadCall("20647590");
  await page.waitForTimeout(10000);
  await microsoftTeamsPage.dialpadCall("92114");
  await page.waitForTimeout(10000);
  await microsoftTeamsPage.dialpadCall("1");
  await page.waitForTimeout(10000);
  await microsoftTeamsPage.navigateEndCall();
});
