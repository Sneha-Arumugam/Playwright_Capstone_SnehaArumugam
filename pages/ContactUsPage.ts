import { Locator, Page, expect } from '@playwright/test';
import { testConfig } from '../config/test.config';
import { BasePage } from './BasePage';

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  attachmentPath?: string;
}

export class ContactUsPage extends BasePage {
  readonly getInTouchHeading: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageTextarea: Locator;
  readonly uploadFileInput: Locator;
  readonly submitButton: Locator;
  readonly successAlert: Locator;
  readonly homeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.getInTouchHeading = page.getByRole('heading', { name: /get in touch/i });
    this.nameInput = page.locator('[data-qa="name"]');
    this.emailInput = page.locator('[data-qa="email"]');
    this.subjectInput = page.locator('[data-qa="subject"]');
    this.messageTextarea = page.locator('[data-qa="message"]');
    this.uploadFileInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('[data-qa="submit-button"]');
    this.successAlert = page.locator('.contact-form .alert-success');
    this.homeButton = page.locator('#form-section a.btn-success');
  }

  async open(): Promise<void> {
    await this.navigate(testConfig.routes.contactUs);
    await expect(this.getInTouchHeading).toBeVisible();
  }

  async submitContactForm(input: ContactFormInput): Promise<void> {
    await this.nameInput.fill(input.name);
    await this.emailInput.fill(input.email);
    await this.subjectInput.fill(input.subject);
    await this.messageTextarea.fill(input.message);

    if (input.attachmentPath) {
      await this.uploadFileInput.setInputFiles(input.attachmentPath);
    }

    // Handle the browser confirmation dialog triggered by submit
    this.page.once('dialog', async (dialog) => {
      await dialog.accept();
    });

    await this.submitButton.click();
  }
}
