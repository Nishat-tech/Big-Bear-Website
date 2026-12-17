import { expect } from '@playwright/test';

export class BuilderPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Cards
    this.cards = page.locator('//a[@href="/layout"]');
    this.confbtn = page.locator('button:has-text("Configure Now")').last();

    // Tabs
    this.interiorTab = page.locator('div').filter({ hasText: /^Interior$/ }).getByRole('button');
    this.exteriorTab = page.locator('div').filter({ hasText: /^Exterior$/ }).getByRole('button');
    this.systemTab = page.locator('div').filter({ hasText: /^System$/ }).getByRole('button');
    this.summaryTab = page.locator('div').filter({ hasText: /^Summary$/ }).getByRole('button');

    // Buttons
    this.confirmButton = page.locator('button:has-text("Confirm")');
    this.backBtn = page.locator('button:has-text("Back")');
    this.closebtn = page.getByRole('button', { name: '×' });

    // Options inside each tab
    this.cardOptions = page.locator('//div[h6]');

    // Navigation buttons
    this.nextBtn = page.locator('button:has-text("Next")');
    this.prevBtn = page.locator('button:has-text("Previous")');

    // Save & Quote form
    this.name = page.getByPlaceholder('Your Name');
    this.email = page.getByPlaceholder('Email');
    this.phone = page.getByPlaceholder('Phone');
    this.cancelBtn = page.locator('button:has-text("Cancel")');
    this.saveBtn = page.locator('button:has-text("Save & Get a Quote")');
    this.submitBtn = page.locator('button:has-text("Submit")');
    this.errorMsg = page.locator('.swal2-validation-message');
    this.okBtn = page.getByRole('button', { name: 'OK' });
  }

  async goto() {
    await this.page.goto('https://bigbearvans.d3pbrrligotzvl.amplifyapp.com/');
  }

  /**
   * 🔹 Select one option in current tab, then click Next
   */
  async selectCardAndNext() {
    const count = await this.cardOptions.count();
    if (count > 0) {
      const randomIndex = Math.floor(Math.random() * count);
      await this.cardOptions.nth(randomIndex).click();

    }
    
    await this.nextBtn.click();
  }

  // 🔹 Navigate Tabs
  async goUntilExterior() {
    while (!(await this.exteriorTab.isVisible())) {
      await this.selectCardAndNext();
    }
    await this.exteriorTab.click();
  }

  async goUntilSystem() {
    while (!(await this.systemTab.isVisible())) {
      await this.selectCardAndNext();
    }
    await this.systemTab.click();
  }

  async goUntilSummary() {
    while (!(await this.summaryTab.isVisible())) {
      await this.selectCardAndNext();
    }
    await this.summaryTab.click();
  }

  async finalize() {
    await this.backBtn.click();
    await this.summaryTab.click();
    if (await this.closebtn.isVisible()) {
      await this.closebtn.click();
    }
    await this.summaryTab.click();
    await this.confirmButton.click();
    await this.cancelBtn.click();
  }

  /**
   * 🔹 Handle Save & Quote Form
   */
  async openForm() {
    await this.saveBtn.click();
    await this.page.waitForTimeout(500);
  }

  async fillForm({ name, email, phone }) {
    if (name !== undefined) await this.name.fill(name);
    if (email !== undefined) await this.email.fill(email);
    if (phone !== undefined) await this.phone.fill(phone);
  }

  async submitForm() {
    await this.submitBtn.click();
    await this.page.waitForTimeout(1000);
  }

  async cancelForm() {
    await this.cancelBtn.click();
    await this.page.waitForTimeout(500);
  }

  async assertErrorVisible() {
    await expect(this.errorMsg).toBeVisible();
  }

  async assertSuccess() {
    await this.okBtn.waitFor({ state: 'visible', timeout: 10000 });
    await this.okBtn.click();
  }

  /**
   * 🔹 Form Scenarios
   */
  async testFormEmptyData() {
    await this.openForm();
    await this.fillForm({ name: "", email: "", phone: "" });
    await this.submitForm();
    await this.assertErrorVisible();
    await this.cancelForm();
  }

  async testFormInvalidData() {
    await this.openForm();
    await this.fillForm({ name: "!!", email: "wrong", phone: "abc" });
    await this.submitForm();
    await this.assertErrorVisible();
    await this.cancelForm();
  }

  async testFormCancelAndResubmit() {
    await this.openForm();
    await this.fillForm({ name: "Test Cancel", email: "cancel@test.com", phone: "123456" });
    await this.cancelForm();
    await this.openForm();
    await this.fillForm({ name: "Retry User", email: "retry@test.com", phone: "9876543210" });
    await this.submitForm();
    await this.assertSuccess();
  }

  /**
   * 🔹 Complete flow inside one card
   */
  async completeCardFlow(cardIndex) {
    console.log(`✅ Running flow for Card ${cardIndex + 1}`);
    await this.goUntilExterior();
    await this.goUntilSystem();
    await this.goUntilSummary();
    await this.finalize();

    // Run Form Tests
    await this.testFormEmptyData();
    await this.testFormInvalidData();
    await this.testFormCancelAndResubmit();
  }

  /**
   * 🔹 Run full flow for all cards
   */
  async clickAllCardsAndCompleteFlow() {
  const totalCards = await this.cards.count();
  console.log(`Total cards found: ${totalCards}`);

  for (let i = 0; i < totalCards; i++) {
    console.log(`🚀 Starting Card ${i + 1}`);
    await this.cards.nth(i).scrollIntoViewIfNeeded();



    // Re-open homepage before each card
    await this.page.goto('https://bigbearvans.d3pbrrligotzvl.amplifyapp.com/');

    // Select card
    await this.cards.nth(i).click();
    await this.confbtn.click({ force: true });

    // Run full flow for this card
    await this.completeCardFlow(i);

    // ✅ Close popup if visible
    if (await this.closebtn.isVisible()) {
      await this.closebtn.click();
    }
  }
}

}
