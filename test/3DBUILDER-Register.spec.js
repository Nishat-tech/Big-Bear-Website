import { test, expect } from '@playwright/test';
import { BuilderPage } from '../pages/3dbuilder';
import { LoginPage } from '../pages/login';
import { RegisterPage } from '../pages/Register';

test('should handle multiple registration and login scenarios in a single test', async ({ page }) => {
  // 1. Navigate to the registration page
  const builderPage = new BuilderPage(page);
  await builderPage.goto();
  await builderPage.clickSignInBtn();
  await expect(page).toHaveURL(/login/);

  const loginPage = new LoginPage(page);
  await loginPage.clickSignUp();
  await expect(page).toHaveURL(/register/);

  const registerPage = new RegisterPage(page);

  // Use a single email for the valid/existing email flow
  const uniqueEmailForTest = `test.user.${Date.now()}@example.com`;

  // 2. Define test data for different scenarios
  const credentials = [
    { description: 'empty fields', name: '', email: '', password: '', confirmPassword: '', isValid: false },
    { description: 'invalid data', name: 'A', email: 'invalid-email', password: '123', confirmPassword: '456', isValid: false },
    { description: 'valid registration', name: 'Test User', email: uniqueEmailForTest, password: 'Password123!', confirmPassword: 'Password123!', isValid: true },
    { description: 'existing email', name: 'Another User', email: uniqueEmailForTest, password: 'Password123!', confirmPassword: 'Password123!', isValid: false, isExistingEmail: true }
  ];

  // 3. Loop through each scenario
  for (const data of credentials) {
    console.log(`Testing scenario: ${data.description}`);

    // Fill the form and submit
    await registerPage.fillForm(data.name, data.email, data.password, data.confirmPassword);
    await registerPage.submit();

    // 4. Assert the outcome based on whether the data was valid
    if (data.isValid) {
      // A. Handle the success dialog and verify redirect to login page
      await page.getByRole('button', { name: 'OK' }).click();
      await expect(page).toHaveURL(/login/);

      // B. Log in with the newly created credentials
      await loginPage.login(data.email, data.password);


      // E. Navigate back to the registration page for the next iteration
      await builderPage.clickSignInBtn();
      await loginPage.clickSignUp();
      await expect(page).toHaveURL(/register/);
    } else {
      // For any invalid data, expect to remain on the registration page
      await expect(page).toHaveURL(/register/);

      // If this is the specific test for an existing email, check for the error popup.
      if (data.isExistingEmail) {
        const dialog = page.getByRole('dialog', { name: /Error/i });
        await expect(dialog).toContainText(/Email already exist/i);
        // Dismiss the error dialog to continue
        await dialog.getByRole('button', { name: 'OK' }).click();
      } else {
        // For other validation errors, reload the page to clear the form.
        await page.reload();
        await expect(page).toHaveURL(/register/); // ensure reload is complete
      }
    }
  }
});
