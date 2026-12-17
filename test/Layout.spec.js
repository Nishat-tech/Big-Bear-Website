import { test, expect } from '@playwright/test';
import { MainPage } from '../pages/MainPage';
import { Layout } from '../pages/Layout';

test('Layout is visible and click it', async ({ page }) => {
  //Go to main page
  const layout = new Layout(page);
  
  await layout.goto();
  await page.pause();
    // Check if the layout is visible
    await expect(layout.layout).toBeVisible();
    //click the view more button
    await layout.clickViewMore();   

})