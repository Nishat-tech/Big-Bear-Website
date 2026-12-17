import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/MainPage';

test('Homepage loads and logo is visible', async ({ page }) => {
  //Go to main page
  const mainPage = new MainPage(page);
  await mainPage.goto();
  await page.pause();

  //check if the hero section is visibel
  await expect(mainPage.heroSection).toBeVisible();
  //check if the submit a custom inquiry button is visible and click it
  await expect(mainPage.submitCustomInquiryBtn).toBeVisible();
  await mainPage.submitCustomInquiryBtn.click();
  await page.waitForLoadState('networkidle');
  const url = await page.url()
  
  if (/calendly\.com\/info-bigbearvans\/custom-inquiry/.test(url)) {
    console.log('Navigated to Calendly custom inquiry page.');
  } else if (/calendly\.com\/info-bigbearvans\/custom-build-your-campervan/.test(url)) {
    console.log('Navigated to Calendly custom build your campervan page.');
  } else {
    console.log('Did not navigate to the expected Calendly page. Current URL: ' + url);
  }
  await page.waitForLoadState('networkidle');
  

  // Go back to the main page     
  await page.goto('https://bigbearvans.com/');
  await expect(page).toHaveURL('https://bigbearvans.com/');

  

  // Check if the span text is visible and clickable, then go back
  const count_num = await mainPage.linkText.count();
  console.log(`Found ${count_num} "For Sale" links on the page.`);
  // Loop through each "For Sale" link    
  
 for (let i = 0; i < count_num; i++) 
  {
    const link = mainPage.linkText.nth(i);
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeVisible();
  // Remove target="_blank" so link opens in same tab
    await link.evaluate(node => node.removeAttribute('target'));
    await link.click();
    const url = await page.url();
    console.log(`Navigated to: ${url}`);
    await page.goBack();
  // If not on homepage, reload homepage
    const currentUrl = await page.url();
    if (currentUrl !== 'https://bigbearvans.com/' && currentUrl !== 'https://bigbearvans.com/#') {
      await mainPage.goto();
    }
    await expect(page).toHaveURL(/https:\/\/bigbearvans.com\/?#?/);
  }
  //Check if the Explore More button is visible and click it
  await expect(mainPage.exploremorebtn).toBeVisible();
  await mainPage.exploremorebtn.click();
  await page.goto('https://bigbearvans.com/');
  await expect(page).toHaveURL('https://bigbearvans.com/');
  
  //Check if the Learn More button is visible and click it
  const learnMoreButton = mainPage.learnmorebtn;
  await learnMoreButton.scrollIntoViewIfNeeded();
  await expect(learnMoreButton).toBeVisible({timeout:50000});
  await learnMoreButton.click();
  //check it the Reach Out Now button is visible and click it
  const reachOutNowButton = mainPage.reachoutnowbtn;
  await reachOutNowButton.scrollIntoViewIfNeeded();
  await expect(reachOutNowButton).toBeVisible({timeout:50000});
  await reachOutNowButton.click();
  // Wait for the page to load after clicking the button
  await page.waitForLoadState('networkidle'); 
  await page.goto('https://bigbearvans.com/');
  await expect(page).toHaveURL('https://bigbearvans.com/');
  // Check if the page title is correct
  const pageTitle = await page.title();
  expect(pageTitle).toBe('Big Bear Vans - Custom Vans for Sale');
  // Check if the page has loaded completely
  await page.waitForLoadState('networkidle');

  
});