import {Page, expect} from '@playwright/test';
export class BooksPage {
  constructor(private readonly page: Page) {}
  private get titles() { return this.page.locator('a[href*="book="]'); }
  async open(base: string) {
    await this.page.goto(`${base}/books`);
    await expect(this.titles.first()).toBeVisible();
  }
  async search(keyword: string) { await this.page.locator('#searchBox').fill(keyword); }
  async expectMatches(keyword: string) {
    await expect(this.titles.first()).toBeVisible();
    await expect.poll(async()=> (await this.titles.allTextContents()).every(t=>t.toLowerCase().includes(keyword.toLowerCase()))).toBe(true);
  }
  async expectEmpty() { await expect(this.titles).toHaveCount(0); }
}
