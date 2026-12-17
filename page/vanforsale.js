import { expect } from '@playwright/test';

export class Vanforsale {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Define locators for elements on the Vanforsale page
    this.heroSection = page.locator('.sale-banner').last();

    // Browse Our Van For Sale button
    this.browseVanForSaleBtn = page.locator('a:has-text("Browse Our Vans For Sale")').last();

    // Contact Us button (top section)
    this.contactUsBtn = page.locator('a:has-text("Contact Us")').nth(1);

    // Car cards
    this.carCards = page.locator('.service-card__more');

  }

  async goto() {
    await this.page.goto('https://bigbearvans.com/vans-for-sale-2/', { waitUntil: 'load', timeout: 60000 });
  }

  // Click the Browse Our Van For Sale button
  async clickBrowseVanForSale() {
    await expect(this.browseVanForSaleBtn).toBeVisible();
    await this.browseVanForSaleBtn.click();
    await expect(this.page).toHaveURL(/vans-for-sale-2/);
    await this.page.goBack();
  }

  // Click the Contact Us button (top one)
  async clickContactUs() {
    await expect(this.contactUsBtn).toBeVisible();
    await this.contactUsBtn.click();
    await expect(this.page).toHaveURL(/vans-for-sale-2/);
    await this.page.goBack();
  }

  // Click car card by index
  async clickCarByIndex(index) {
    const card = this.carCards.nth(index);
    await card.scrollIntoViewIfNeeded();
    await expect(card).toBeVisible();
    await card.click();
    await this.page.waitForLoadState('networkidle');
    await expect(this.page).toHaveURL(/car/); 
  }

  // Go back
  async goBack() {
    await this.page.goBack();
    await this.page.waitForLoadState('networkidle');
  }

  // Click all car cards one by one and go back
  async clickAllCarCards() {
    const count = await this.carCards.count();
    console.log(`Found ${count} car cards on the page.`);

    for (let i = 0; i < count; i++) {
      const card = this.carCards.nth(i);
      await card.scrollIntoViewIfNeeded();
      await expect(card).toBeVisible();
      await card.click();
      console.log(`Clicked on car card ${i + 1}/${count}`);
      //page navigation may take time, so wait for it
      await this.page.waitForLoadState('load', { timeout: 60000 });  

      await this.goBack();
    }
  }

  // ✅ Click the last Contact Us button (re-locate fresh each time)
  async clickContactUs1() {
    const contactUsBtn1 = this.page.locator('a:has-text("Contact Us")').last();
    await contactUsBtn1.scrollIntoViewIfNeeded();
    await expect(contactUsBtn1).toBeVisible();
    await contactUsBtn1.click();
    await expect(this.page).toHaveURL('/calendly\.com\/info-bigbearvans\/custom-build-your-campervan/calendly.com/info-bigbearvans/');
    await this.page.goBack();
  }
}
