import { BrowserContext, expect, type Locator, type Page } from "@playwright/test";

export class AgentAppPage {
  readonly page: Page;

  //Agent App Menu
  readonly agentState: Locator;
  readonly agentIcon: Locator;
  readonly agentCallButton: Locator;
  readonly sectionAgent: Locator;
  readonly logoutButton: Locator;
  readonly confirmLogoutButton: Locator;
  readonly agentOptionAvailable: Locator;
  //Actions to start call
  readonly newOutboundButton: Locator;
  readonly directoryLabel: Locator;
  readonly inputSearchBox: Locator;
  readonly voiceCallButton: Locator;
  readonly selectSkillDropdown: Locator;
  readonly listSkill: Locator;
  readonly testingOutboundSkill: Locator;
  readonly callButton: Locator;
  readonly cancelButton: Locator;
  //Agent Keypad
  readonly keypadScreen: Locator;
  readonly keypadButton: Locator;
  readonly keypadInput: Locator;
  readonly number0: Locator;
  readonly number1: Locator;
  readonly number2: Locator;
  readonly number3: Locator;
  readonly number4: Locator;
  readonly number5: Locator;
  readonly number6: Locator;
  readonly number7: Locator;
  readonly number8: Locator;
  readonly number9: Locator;
  readonly pound: Locator;

  constructor(page: Page) {
    this.page = page;
    //Agent Menu
    this.agentState = page.locator("class[data-testid='current-agent-state']");
    this.agentIcon = page.locator("p[class*='MuiTypography-root']");
    //Actions to create a call
    this.newOutboundButton = page.locator("div[data-testid='newOutbound']");
    this.directoryLabel = page.locator("h4[aria-label='Directory']");
    this.inputSearchBox = page.locator("input[id='searchField']");
    this.voiceCallButton = page.locator("div[data-testid='voice-outbound-option']");
    this.selectSkillDropdown = page.locator("div[data-testid='Skill-id-interaction']");
    this.listSkill = page.locator("ul[role='listbox']");
    this.testingOutboundSkill = page.locator("li[data-value='218451']");
    this.callButton = page.locator("button[data-testid='multi-skill-dropdown-call-btn']");
    this.cancelButton = page.locator("button[data-testid='multi-skill-dropdown-cancel-btn']");
    this.agentCallButton = page.locator("div[data-testid='current-agent-state']");
    this.sectionAgent = page.locator("section[id='agent-state-section']");
    this.logoutButton = page.locator("//section[@id = 'agent-state-section']//p[text() = 'Log Out']");
    this.confirmLogoutButton = page.locator("button[data-testid='primary-button-click']");
    //agent state
    this.agentOptionAvailable = page.locator("div[data-testid='current-agent-state']");
    //buttons to call for dial input
    this.keypadScreen = page.locator("div[data-testid='contact-card']");
    this.keypadButton = page.locator("button[data-testid='keypad']");
    this.keypadInput = page.locator("input[data-testid='form-field-keyValue']");
    this.number0 = page.locator("button[data-testid='dial-button-10']");
    this.number1 = page.locator("button[data-testid='dial-button-0']");
    this.number2 = page.locator("button[data-testid='dial-button-1']");
    this.number3 = page.locator("button[data-testid='dial-button-2']");
    this.number4 = page.locator("button[data-testid='dial-button-3']");
    this.number5 = page.locator("button[data-testid='dial-button-4']");
    this.number6 = page.locator("button[data-testid='dial-button-5']");
    this.number7 = page.locator("button[data-testid='dial-button-6']");
    this.number8 = page.locator("button[data-testid='dial-button-7']");
    this.number9 = page.locator("button[data-testid='dial-button-8']");
    this.pound = page.locator("button[data-testid='dial-button-11']");
  }

  async navigateToNewOutboundSection() {
    await expect(this.newOutboundButton).toBeVisible();
    await this.newOutboundButton.click();
    await expect(this.directoryLabel).toBeVisible();
    await expect(this.inputSearchBox).toBeVisible();
  }

  async createCall(phoneNumber: string) {
    await expect(this.inputSearchBox).toBeVisible();
    await this.inputSearchBox.click();
    await this.inputSearchBox.fill(phoneNumber);
    await this.page.waitForTimeout(1000);
    await expect(this.voiceCallButton).toBeVisible();
    await this.voiceCallButton.click();
    await this.page.waitForTimeout(3000);
    await expect(this.selectSkillDropdown).toBeVisible();
    await this.selectSkillDropdown.click();

    await expect(this.listSkill).toBeVisible();
    await this.page.waitForTimeout(3000);
    await expect(this.testingOutboundSkill).toBeVisible();
    await this.page.waitForTimeout(1000);
    await this.testingOutboundSkill.click();
    await this.page.waitForTimeout(3000);
    await expect(this.callButton).toBeEnabled();
    await expect(this.callButton).toBeVisible();
    await this.callButton.click();
  }

  async inputKeypadOption() {
    await expect(this.keypadButton).toBeVisible();
    await this.keypadButton.click();
    await this.page.waitForTimeout(1000);
    await expect(this.keypadInput).toBeVisible();
    await this.page.waitForTimeout(1000);
    await expect(this.number0).toBeVisible();
    await expect(this.number1).toBeVisible();
    await expect(this.number2).toBeVisible();
    await expect(this.number3).toBeVisible();
    await expect(this.number4).toBeVisible();
    await expect(this.number5).toBeVisible();
    await expect(this.number6).toBeVisible();
    await expect(this.number7).toBeVisible();
    await expect(this.number8).toBeVisible();
    await expect(this.number9).toBeVisible();
    await this.keypadInput.click();
    await this.page.waitForTimeout(1000);
  }
  async inputOption4() {
    await this.number4.click();
    await this.page.waitForTimeout(15000);
  }

  //FEIN CODE CA:112110672
  async inputFEINCodeUserCA() {
    await this.keypadInput.click();
    await this.page.waitForTimeout(4000);
    await this.number1.click();
    await this.number1.click();
    await this.number2.click();
    await this.number1.click();
    await this.number1.click();
    await this.number0.click();
    await this.number6.click();
    await this.number7.click();
    await this.number2.click();
    await this.pound.click();
    await this.page.waitForTimeout(10000);
    //3000 y 8000
  }

  //SEIN CODE CA: 20647590
  async inputSEINCodeUserCA() {
    await this.keypadInput.click();
    await this.page.waitForTimeout(4000);
    await this.number2.click();
    await this.number0.click();
    await this.number6.click();
    await this.number4.click();
    await this.number7.click();
    await this.number5.click();
    await this.number9.click();
    await this.number0.click();
    await this.pound.click();
    await this.page.waitForTimeout(10000);
  }

  //ZIP CODE CA: 92114
  async inputZIPCodeUserCA() {
    await this.keypadInput.click();
    await this.page.waitForTimeout(4000);
    await this.number9.click();
    await this.number2.click();
    await this.number1.click();
    await this.number1.click();
    await this.number4.click();
    await this.pound.click();
    await this.page.waitForTimeout(10000);
  }

  //CONFIRM DATA IS CORRECT
  async inputConfirmationCode() {
    await this.keypadInput.click();
    await this.page.waitForTimeout(3000);
    await this.number1.click();
    await this.page.waitForTimeout(15000);
  }

  async logout() {
    await expect(this.sectionAgent).toBeVisible();
    await this.sectionAgent.hover();
    await expect(this.logoutButton).toBeVisible();
    await this.logoutButton.click();
    await this.page.waitForTimeout(10000);
    await expect(this.confirmLogoutButton).toBeVisible();
    await this.confirmLogoutButton.click();
  }

  //FEIN CODE IL:752604955
  async inputFEINCodeUserIL() {
    await this.keypadInput.click();
    await this.page.waitForTimeout(8000);
    await this.number7.click();
    await this.number5.click();
    await this.number2.click();
    await this.number6.click();
    await this.number0.click();
    await this.number4.click();
    await this.number9.click();
    await this.number5.click();
    await this.number5.click();
    await this.pound.click();
    await this.page.waitForTimeout(12000);
  }
  //ZIP CODE IL 60441
  async inputZIPCodeUserIL() {
    await this.keypadInput.click();
    await this.page.waitForTimeout(4000);
    await this.number6.click();
    await this.number0.click();
    await this.number4.click();
    await this.number4.click();
    await this.number1.click();
    await this.pound.click();
    await this.page.waitForTimeout(8000);
  }

  //spanish version CA
  async inputSpanishOption() {
    await this.number2.click();
    await this.page.waitForTimeout(5000);
  }
}
