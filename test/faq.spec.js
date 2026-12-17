import {test, expect} from '@playwright/test';
import { faqs } from '../pages/faq';
test('FAQ functionality', async ({ page }) => {
  const faqPage = new faqs(page);
  await faqPage.goto();
  await page.pause();
    // Check if the FAQ section is visible     
    await expect(faqPage.faqSection).toBeVisible();
    await expect(faqPage.faqheading).toBeVisible();
    // Check the number of FAQ items
    const faqCount = await faqPage.getFaqCount();
    console.log(`Found ${faqCount} FAQ items.`);
    expect(faqCount).toBeGreaterThan(0);
    // Expand all FAQs and check their visibility
    await faqPage.expandAllFaqs(); 
    // Collapse all FAQs and check their visibility
    await faqPage.collapseAllFaqs();
});