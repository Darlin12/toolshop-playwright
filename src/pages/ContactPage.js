class ContactPage {
  constructor(page) {
    this.page = page;
    this.message = page.getByTestId('message');
    this.messageError = page.getByTestId('message-error');
    this.subjectError = page.getByTestId('subject-error');
    this.submit = page.getByTestId('contact-submit');
  }

  open() { return this.page.goto('/contact'); }
  enterMessage(text) { return this.message.fill(text); }
  validateIncompleteForm() { return this.submit.click(); }
}

module.exports = { ContactPage };
