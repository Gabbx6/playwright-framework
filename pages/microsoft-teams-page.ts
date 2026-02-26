import { expect, type Locator, type Page } from "@playwright/test";

export class MicrosoftTeamsPage {
  readonly page: Page;
  // Side Menu
  readonly chatButton: Locator;
  readonly calendarButton: Locator;
  readonly callsButton: Locator;
  // Calls
  readonly callsTitle: Locator;
  readonly typeNumberInput: Locator;
  readonly callIconButton: Locator;
  readonly dialpadButton: Locator;
  readonly typeDialInput: Locator;
  readonly callEndButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Side Menu
    this.chatButton = page.locator("//div[@role = 'navigation']//span[text() = 'Chat']");
    this.calendarButton = page.locator("//div[@role = 'navigation']//span[text() = 'Calendar']");
    this.callsButton = page.locator("//div[@role = 'navigation']//span[text() = 'Calls']");
    // Calls Screen
    this.callsTitle = page.locator("//h2[text() = 'Calls']");
    this.typeNumberInput = page.locator("input[aria-label= 'Type a name or number']");
    this.callIconButton = page.locator("button[data-tid='call-button']");
    this.dialpadButton = page.locator("button[data-inp='dialpad-button']");
    this.typeDialInput = page.locator("input[aria-label='Dialpad input']");
    this.callEndButton = page.locator("[data-tid='ubar-horizontal-end']");
  }

  async navigateDashboardPage() {
    await this.page.goto("https://teams.microsoft.com");
    await expect(this.chatButton).toBeVisible();
    await expect(this.calendarButton).toBeVisible();
    await expect(this.callsButton).toBeVisible();
  }

  async navigateCallsScreen() {
    await expect(this.callsButton).toBeVisible();
    await this.callsButton.click();
    await expect(this.callsTitle).toBeVisible();
    await expect(this.typeNumberInput).toBeVisible();
  }

  async createCall(phoneNumber: string) {
    await this.typeNumberInput.click();
    await this.typeNumberInput.fill(phoneNumber);
    await expect(this.callIconButton).toBeEnabled();
    await this.callIconButton.click();
  }

  async dialpadCall(numberOption: string) {
    await this.dialpadButton.click();
    await this.typeDialInput.click();
    await this.typeDialInput.fill(numberOption);
  }

  async navigateEndCall() {
    await expect(this.callEndButton).toBeVisible();
    await this.callEndButton.click();
  }
}
