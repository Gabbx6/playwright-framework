import { test, chromium } from '@playwright/test';
import { MicrosoftTeamsPage } from './../pages/microsoft-teams-page';

// PROFILE
// chrome://version
const PROFILE_1 = 'Profile 1';
const PROFILE_DEFAULT = 'Default';
// const GOOGLE_CHROME_PROFILE_PATH = 'C:/Users/carojas/AppData/Local/Google/Chrome/User Data';
const GOOGLE_CHROME_PROFILE_PATH = 'C:/Users/carojas';

test('Call test', async () => {
  const context = await chromium.launchPersistentContext(GOOGLE_CHROME_PROFILE_PATH, {
    headless: false,
    channel: 'chrome', // Use local installed Chrome,
    args: [`--profile-directory=${PROFILE_DEFAULT}`],
    logger: {
      isEnabled: (name, severity) => true,
      log: (name, severity, message, args) => {
        console.log(`[${severity}] ${name}: ${message}`);
      },
    },
  });
  const page = await context.newPage();
  const microsoftPage = new MicrosoftTeamsPage(page);
  await microsoftPage.navigateDashboardPage();
  await microsoftPage.navigateCallsScreen();
  await page.waitForTimeout(3000);

});