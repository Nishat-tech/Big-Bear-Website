import { expect } from '@playwright/test';

export class RegisterPage {
  constructor(page) {
    this.page = page;
    // Using getByPlaceholder and getByRole for more resilient locators
    this.nameField = page.getByPlaceholder('Enter Name');
    this.emailField = page.getByPlaceholder('Enter Email');
    this.passwordField = page.getByPlaceholder('Enter Password');
    this.confirmPasswordField = page.getByPlaceholder('Confirm Password');
    this.registerBtn = page.getByRole('button', { name: 'Register' });
  }

  async fillForm(name, email, password, confirmPassword) {
    await this.nameField.fill(name);
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.confirmPasswordField.fill(confirmPassword);
  }

  async submit() {
    await this.registerBtn.click();
  }
}
