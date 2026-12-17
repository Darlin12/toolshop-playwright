const { test, expect } = require('../../fixtures/shop');

test('correcting the email clears its error without clearing the password error', async ({ login }) => {
  await login.open();
  await login.submitIncomplete();
  await expect(login.emailError).toContainText('Email is required');
  await expect(login.passwordError).toContainText('Password is required');
  await login.enterEmail('invalid');
  await expect(login.emailError).toContainText('Email format is invalid');
  await login.enterEmail('reader@example.com');
  await expect(login.emailError).toBeHidden();
  await expect(login.passwordError).toBeVisible();
});

test('visitors can reach registration from sign-in', async ({ login, page }) => {
  await login.open();
  await login.openRegistration();
  await expect(page).toHaveURL('/auth/register');
});

test('contact message requires 50 characters and other mandatory fields remain independent', async ({ contact }) => {
  await contact.open();
  await contact.enterMessage('x'.repeat(49));
  await contact.validateIncompleteForm();
  await expect(contact.messageError).toContainText('50');
  await contact.enterMessage('x'.repeat(50));
  await expect(contact.messageError).toBeHidden();
  await expect(contact.subjectError).toContainText('Subject is required');
});
