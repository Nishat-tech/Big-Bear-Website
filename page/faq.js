import { expect } from '@playwright/test';
export class faqs {
    
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.faqSection = page.locator('.elementor-element-bc4e7ea');
    this. faqheading = page.locator('h2:has-text("Frequently Asked Questions")');
    this.faqItems = page.locator('.elementskit-card');
    this.faqTitles = page.locator('.ekit-accordion-title');
    this.faqContents = page.locator('.ekit-accordion--content');
  }

  async goto() {
    await this.page.goto('https://bigbearvans.com/faq/', { waitUntil: 'load', timeout: 60000 });
  }

  async getFaqCount() {
    return await this.faqItems.count();
  }

  async clickFaqTitle(index) {
    await this.faqTitles.nth(index).click();
  }

  async isFaqContentVisible(index) {
    return await this.faqContents.nth(index).isVisible();
  }

 

  async expandAllFaqs() {
    const count = await this.getFaqCount();
    for (let i = 0; i < count; i++) {
      if (!(await this.isFaqContentVisible(i))) {
        await this.clickFaqTitle(i);
        await this.page.waitForTimeout(500); // Small wait for animation
      }
      await expect(this.faqContents.nth(i)).toBeVisible();
    }
  }
    async collapseAllFaqs() {
        const count = await this.getFaqCount();
        for (let i = 0; i < count; i++) {
        if (await this.isFaqContentVisible(i)) {
            await this.clickFaqTitle(i);
            await this.page.waitForTimeout(200); // Small wait for animation
        }
        await expect(this.faqContents.nth(i)).not.toBeVisible();
        }
    }
}
