import * as path from 'path';
import { expect, test } from '../fixtures/testFixtures';
import contactData from '../testdata/contact.json';

test.describe('Contact Us Form Validation', () => {
  test('TC07 - Submit Contact Us form with file attachment', async ({ contactUsPage }) => {
    const submission = contactData.contactSubmission;
    const attachmentPath = path.resolve(__dirname, '..', 'testdata', submission.attachmentFileName);

    await contactUsPage.open();
    await contactUsPage.submitContactForm({
      name: submission.name,
      email: submission.email,
      subject: submission.subject,
      message: submission.message,
      attachmentPath,
    });

    await expect(contactUsPage.successAlert).toContainText(
      'Success! Your details have been submitted successfully.'
    );
  });
});
