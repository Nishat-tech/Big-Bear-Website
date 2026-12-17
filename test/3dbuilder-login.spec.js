import { test, expect } from '@playwright/test';
import { BuilderPage } from '../pages/3dbuilder';
import { LoginPage } from '../pages/login';
import { RegisterPage } from '../pages/Register';

test('should handle multiple login scenarios', async ({ page }) => {
  // --- Test Setup: Create a valid user to test login ---
  const builderPage = new BuilderPage(page);
  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  const validUser = {
    email: `valid.user.${Date.now()}@example.com`,
    password: 'Password123!',
  };

  // Navigate and register the user to ensure we have a valid account for testing
  await builderPage.goto();
  await builderPage.clickSignInBtn();
  await loginPage.clickSignUp();
  await registerPage.fillForm('Valid User', validUser.email, validUser.password, validUser.password);
  await registerPage.submit();
  await page.getByRole('button', { name: 'OK' }).click({ force: true });
  await expect(page).toHaveURL(/login/); // Now we are on the login page with a known user

  // --- Test Scenarios ---
  const credentials = [
    // Add a flag to distinguish between failures that show a dialog and those that don't.
    { description: 'invalid email', email: 'invalid-email@test.com', password: validUser.password, isValid: false, expectDialog: true },
    { description: 'incorrect password', email: validUser.email, password: 'wrong-password', isValid: false, expectDialog: true },
    { description: 'empty fields (client-side validation)', email: '', password: '', isValid: false, expectDialog: false },
    { description: 'valid login', email: validUser.email, password: validUser.password, isValid: true },
  ];

  for (const data of credentials) {
    console.log(`Testing scenario: ${data.description}`);

    // Fill the form and submit
    await loginPage.fillForm(data.email, data.password);
    await loginPage.submit();

    if (data.isValid) {


      // B. Now that we know navigation is complete, we can assert the URL.
      await expect(page).toHaveURL('https://bigbearvans.d3pbrrligotzvl.amplifyapp.com/');
      //verify successful login by checking for the "profile" button
      await builderPage.clickProfileBtn();
      await builderPage.clickLogoutBtn();
        } else {
      if (data.expectDialog) {
        // For server-side errors, an error dialog should appear.
        const dialog = page.getByRole('dialog');
        await expect(dialog).toBeVisible();
        await expect(dialog).toContainText(/Invalid credentials/i);
        // Dismiss the dialog to allow the test to continue.
        await dialog.getByRole('button', { name: 'OK' }).click({ force: true });
      } else {
        // Pressing 'Escape' dismisses the native browser validation pop-up, which unblocks navigation.
        await page.keyboard.press('Escape');
        // For client-side validation, a direct navigation to the login page is the most reliable way to reset the form.
        await page.goto('https://bigbearvans.d3pbrrligotzvl.amplifyapp.com/login');
      }
      // For all invalid cases (with or without dialog), we should remain on the login page.
      await expect(page).toHaveURL(/login/);
    }
    
  }
});
