import { test, expect } from '@playwright/test';
import { Vanforsale } from '../pages/vanforsale';
import { time } from 'console';

test('Van for sale is visible and click it', async ({ page }) => {
  const vanforsale = new Vanforsale(page);

  // Go to main page
  await vanforsale.goto();
  await page.pause();

  // Check if the hero section is visible
  await expect(vanforsale.heroSection).toBeVisible();

  // Click the Browse Our Van For Sale button
  await vanforsale.clickBrowseVanForSale();

  // Verify URL of Van For Sale page
  await expect(page).toHaveURL(/vans-for-sale-2/, { timeout: 60000 });

  // Click "Contact Us" button from Van For Sale page
  await vanforsale.clickContactUs();


  // Verify "Contact Us" page URL
  await expect(page).toHaveURL(/vans-for-sale-2/);

  // Click all car cards
  await vanforsale.clickAllCarCards();

  // After clicking car card, click Contact Us again
  await vanforsale.clickContactUs1('/calendly\.com\/info-bigbearvans\/custom-build-your-campervan/calendly.com/info-bigbearvans/');
});
