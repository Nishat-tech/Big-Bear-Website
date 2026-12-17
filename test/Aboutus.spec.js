import { test, expect } from '@playwright/test';
import { Vanforsale } from '../pages/vanforsale';
import {Aboutus} from '../pages/aboutus';
import { time } from 'console';

test('About us page is visible and click it', async ({ page }) => {
  const aboutus = new Aboutus(page);
    // Go to About Us page  
    await aboutus.goto();
    await page.pause();
});