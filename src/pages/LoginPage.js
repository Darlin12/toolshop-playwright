class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.getByTestId('email');
    this.emailError = page.getByTestId('email-error');
    this.passwordError = page.getByTestId('password-error');
    this.submit = page.getByTestId('login-submit');
    this.register = page.getByTestId('register-link');
  }

  open() { return this.page.goto('/auth/login'); }
  submitIncomplete() { return this.submit.click(); }
  enterEmail(email) { return this.email.fill(email); }
  openRegistration() { return this.register.click(); }
}

module.exports = { LoginPage };
