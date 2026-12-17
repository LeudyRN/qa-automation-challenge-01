import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async open(baseUrl: string) {
    await this.page.goto(`${baseUrl}/login`, { waitUntil: 'domcontentloaded' });
  }

  async login(user: string, password: string) {
    await this.page.locator('#userName').fill(user);
    await this.page.locator('#password').fill(password);
    await this.page.getByRole('button', { name: 'Login', exact: true }).click();
  }

  async expectAuthenticated(user: string) {
    await expect(this.page).toHaveURL(/\/profile\/?$/);
    await expect(this.page.locator('#userName-value')).toHaveText(user);
    await expect(this.page.getByRole('button', { name: /^log\s*out$/i })).toBeVisible();
  }

  async expectInvalid() {
    await expect(this.page.getByText('Invalid username or password!', { exact: true })).toBeVisible();
    await expect(this.page).toHaveURL(/\/login\/?$/);
  }
}
