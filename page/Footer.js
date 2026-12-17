export class Footer{
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    //Footer section  
    this.footer = page.locator('footer');
    //Footer logo 
    this.footerLogo = page.getByRole('link', { name: 'Big Bear Vans' }).last();
    //Footer logo link
    this.footerLogoLink = page.locator('img[alt="Big Bear Vans"]').last();
    // link in the footer
    this.footerLinks = page.locator('.elementor-icon-list-items li a'); 
    // //Privacy Policy link in the footer 
    // this.privacyPolicyLink = page.locator('footer a').filter({ hasText: 'Privacy Policy' });
    // //Terms of Service link in the footer
    // this.termsOfServiceLink = page.locator('footer a').filter({ hasText: 'Terms of Service' });
    //Social Media links in the footer    
    this.socialLinks = page.locator('.elementor-social-icons-wrapper a.elementor-social-icon');
  }

  async clickAllSocialIcons() {
    const count = await this.socialLinks.count();

    for (let i = 0; i < count; i++) {
      const link = this.socialLinks.nth(i);

      const [newPage] = await Promise.all([
        this.page.context().waitForEvent('page'),
        link.click(),
      ]);

      await newPage.waitForLoadState();
      console.log(`Opened: ${await newPage.url()}`);
      await newPage.close();
    }
  }
  async clickAllFooterLinks() {
        const count = await this.footerLinks.count();

    for (let i = 0; i < count; i++) {
        const link = this.footerLinks.nth(i);

        // get href
        const url = await link.getAttribute('href');
        console.log(`Clicking footer link: ${url}`);

        // agar link nayi tab me open hota hai
        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            // middle-click to open in new tab
            link.click({ button: 'middle' }) // middle-click = new tab
        ]);

        await newPage.waitForLoadState();
        console.log(`Opened: ${await newPage.url()}`);

        await newPage.close(); // close tab after checking
    }
    

  }
  async scrollToFooter() {
    await this.footer.scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(2000); // thoda wait for smooth render
    }
}