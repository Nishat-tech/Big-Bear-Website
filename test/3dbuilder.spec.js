import { test, expect } from '@playwright/test';
import { BuilderPage } from '../pages/3dbuilder';
import { LoginPage } from '../pages/login';
import { RegisterPage } from '../pages/Register';

test('Click all cards and navigate back using POM', async ({ page }) => {
    
    const builderPage = new BuilderPage(page);
    await builderPage.goto();
    await page.pause();
    // await builderPage.clickBBVTxt();
    // await expect(page).toHaveURL('https://bigbearvans.d3pbrrligotzvl.amplifyapp.com/');
     await builderPage.clickAllCardsAndCompleteFlow();
    
});