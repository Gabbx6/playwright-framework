import { test, chromium } from "@playwright/test";
import { NicePage } from "../pages/nice-page";
import { AgentAppPage } from "../pages/agent-app-page";
import config from "../config.json";

const GOOGLE_CHROME_PROFILE_PATH = config.google_chrome_profile_path;
const PROFILE = config.profile;

test("Call test", async () => {
  const context = await chromium.launchPersistentContext(GOOGLE_CHROME_PROFILE_PATH, {
    headless: false,
    channel: "chrome", // Use local installed Chrome,
    args: [`--profile-directory=${PROFILE}`],
  });
  const page0 = await context.newPage();
  const nicePage = new NicePage(page0);
  await nicePage.navigateLoginPage();
  await nicePage.fillLogin("carla.rojas@ascensus.com");
  await page0.waitForTimeout(5000);
  await nicePage.navigateToApplicationSideMenu();
  const page1 = await nicePage.navigateToAgentApp(context);
  const agentAppPage = new AgentAppPage(page1);
  await page0.waitForTimeout(9000);
  await agentAppPage.navigateToNewOutboundSection();

  await agentAppPage.createCall("8775485022"); //Phone number for CA
  await page1.waitForTimeout(4000);
  await agentAppPage.inputKeypadOption();
  await page1.waitForTimeout(2000);
  await agentAppPage.inputSpanishOption();
  await page1.waitForTimeout(25000);
  await agentAppPage.inputOption4();

  await agentAppPage.inputFEINCodeUserCA();
  await agentAppPage.inputSEINCodeUserCA();
  await agentAppPage.inputZIPCodeUserCA();
  await agentAppPage.inputConfirmationCode();
  await agentAppPage.logout();
});
