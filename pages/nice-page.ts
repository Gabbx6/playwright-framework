import { BrowserContext, expect, type Locator, type Page } from "@playwright/test";

export class NicePage {
  readonly page: Page;
  // Side login
  readonly username: Locator;
  readonly nextButton: Locator;
  //side dashboard application
  readonly applicationButton: Locator;
  readonly adminLogo: Locator;
  readonly profileButton: Locator;
  readonly signOutButton: Locator;
  //Aplications
  readonly acdApp: Locator;
  readonly maxApp: Locator;
  readonly agentApp: Locator;
  readonly cxoneAttendantApp: Locator;
  readonly studioApp: Locator;
  readonly studioAuhtApp: Locator;

  constructor(page: Page) {
    this.page = page;
    // Login
    this.username = page.locator("input[id='username']");
    this.nextButton = page.locator("button[id='btnNext']");
    // Side dashboard application
    this.applicationButton = page.locator("div[role='button'][aria-label='Applications']");
    this.adminLogo = page.locator("div[class*='app-name-panel']");
    this.profileButton = page.locator("div[class=user-panel]");
    this.signOutButton = page.locator("button[id='logout']");
    // Applications
    this.acdApp = page.locator("a[id='select-acd']");
    this.maxApp = page.locator("a[id='select-max']");
    this.agentApp = page.locator("a[id='select-cxa']");
    this.cxoneAttendantApp = page.locator("a[id='select-cxOneAttendant']");
    this.studioApp = page.locator("a[id='select-cxStudio']");
    this.studioAuhtApp = page.locator("a[id='select-studio']");
  }

  async navigateLoginPage() {
    await this.page.goto("https://cxone.niceincontact.com");
  }

  async fillLogin(username: string) {
    await expect(this.username).toBeVisible;
    await this.username.fill(username);
    await this.page.waitForTimeout(1000);
    await expect(this.nextButton).toBeVisible;
    await this.nextButton.click();
    await this.page.waitForTimeout(3000);
    await expect(this.profileButton).toBeVisible();
    await expect(this.adminLogo).toBeVisible();
    await expect(this.applicationButton).toBeVisible();
  }

  async navigateToApplicationSideMenu() {
    await expect(this.applicationButton).toBeVisible();
    await this.applicationButton.click();
    await expect(this.acdApp).toBeVisible();
    await expect(this.maxApp).toBeVisible();
    await expect(this.cxoneAttendantApp).toBeVisible();
    await expect(this.studioApp).toBeVisible();
    await expect(this.studioAuhtApp).toBeVisible();
    await expect(this.agentApp).toBeVisible();
  }

  async SingOut() {
    await expect(this.profileButton).toBeVisible();
    await this.profileButton.click();
    await this.page.waitForTimeout(10000);
    await expect(this.signOutButton).toBeVisible();
    await this.signOutButton.click();
  }

  async navigateToAgentApp(context: BrowserContext) {
    await expect(this.agentApp).toBeVisible();
    const [newPage] = await Promise.all([
      context.waitForEvent("page"), // Wait new page
      this.agentApp.click(), // Action dispatch new page
    ]);
    return newPage;
  }
}
