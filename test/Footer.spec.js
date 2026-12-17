import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/MainPage';
import { Header } from '../pages/Header';
import { Footer } from '../pages/Footer';
test('Footer is visible and click it', async ({ page }) => {
  //Go to main page     
    const mainPage = new MainPage(page);
    const footer = new Footer(page);
    await mainPage.goto();
    page.pause();

// Check if the footer is visible
  await footer.scrollToFooter();
    
  
  //check if the footer logo is visible and click it
  await expect(footer.footerLogo).toBeVisible();
  await footer.footerLogo.click();
  await expect(page).toHaveURL('https://bigbearvans.com/');
  //check if the footer logo link is visible and click it
  await footer.scrollToFooter();
  await expect(footer.footerLogoLink).toBeVisible();
  await footer.footerLogoLink.click();
  await expect(page).toHaveURL('https://bigbearvans.com/');


  //   // // Check if the Contact Us link in the footer is visible and click it
  // await expect(mainPage.contactUsLink).toBeVisible();
  // await mainPage.contactUsLink.click();
  // await expect(page).toHaveURL('https://bigbearvans.com/contact-us/');  
  // // Check if the Privacy Policy link in the footer is visible and click it
  // await expect.soft(mainPage.privacyPolicyLink).toBeVisible(); 
  // await mainPage.privacyPolicyLink.soft.click();
  // await expect.soft(page).toHaveURL('https://bigbearvans.com/privacy-policy/');
  // // Check if the Terms of Service link in the footer is visible and click it     
  // await expect.soft(mainPage.termsOfServiceLink).toBeVisible();  
  // await mainPage.termsOfServiceLink.soft.click();
  // await expect.soft(page).toHaveURL('https://bigbearvans.com/terms-of-service/');
  await footer.scrollToFooter();  
  
 

  // Click all social media icons in the footer
  await footer.clickAllSocialIcons();

  // Click all footer links in the footer
  await footer.clickAllFooterLinks();


});