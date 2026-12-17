import { expect } from '@playwright/test';

export class Aboutus {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }
  async goto() {
    await this.page.goto('https://bigbearvans.com/about-us/', { waitUntil: 'load', timeout: 60000 });
  } 
}