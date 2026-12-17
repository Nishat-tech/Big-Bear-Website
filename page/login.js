export class LoginPage {
  constructor(page) {
    this.page = page;
    // Using modern, resilient locators
    this.emailField = page.getByPlaceholder('Enter Email');
    this.passwordField = page.getByPlaceholder('Enter Password');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
    // Assuming "Sign Up" is a link, getByRole is more robust than by text.
    this.signUpBtn = page.getByRole('link', { name: 'Sign Up' });
  }

  async fillForm(email, password) {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
  }

  async login(email, password) {
    await this.fillForm(email, password);
    await this.submit();
  }

  async submit() {
    await this.loginBtn.click();
  }

  async clickSignUp() {
    await this.signUpBtn.click();
  }
}
