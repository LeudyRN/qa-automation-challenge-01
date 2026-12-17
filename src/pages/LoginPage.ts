import {Page, expect} from '@playwright/test';
export class LoginPage {
  constructor(private readonly page: Page) {}
  async open(base: string) { await this.page.goto(`${base}/login`); }
  async login(user: string, password: string) {
    await this.page.locator('#userName').fill(user);
    await this.page.locator('#password').fill(password);
    await this.page.locator('#login').click();
  }
  async expectAuthenticated(user: string) {
    await expect(this.page.locator('#userName-value')).toHaveText(user);
    await expect(this.page.getByRole('button',{name:'Log out',exact:true})).toBeVisible();
  }
  async expectInvalid() {
    await expect(this.page.getByText('Invalid username or password!',{exact:true})).toBeVisible();
  }
}
