import { expect } from '@playwright/test';

export class Layout {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.layout = page.locator('h2:has-text("Layout")');
    this.viewmorebtn = page.locator('a:has-text("View More")');
  }

  async goto() {
    await this.page.goto('https://bigbearvans.com/layout-page/');
  }

  // Check all "View More" buttons in loop, click, then go back
  async clickViewMore() {
    const count_num = await this.viewmorebtn.count();
    console.log(`Found ${count_num} "View More" links on the page.`);

    for (let i = 0; i < count_num; i++) {
      const link = this.viewmorebtn.nth(i);
        console.log(`Clicking "View More" link ${i + 1}/${count_num}`);




      await link.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(5000);//50 seconds for smooth render
      // Ensure the link is visible before clicking 
      await expect(link).toBeVisible();

      // Remove target="_blank" so link opens in same tab
      await link.evaluate(node => node.removeAttribute('target'));

      await Promise.all([
        this.viewmorebtn.nth(i).click(),
        this.page.waitForNavigation({ waitUntil: 'load', timeout: 60000 })  
  ]);
      const url = await this.page.url();
      console.log(`Navigated to: ${url}`);

      // Go back
      await this.page.goBack();

      // Ensure we are back on the layout page
      await expect(this.page).toHaveURL('https://bigbearvans.com/layout-page/');
    }
  }
}
