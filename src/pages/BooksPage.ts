import { Page, expect } from '@playwright/test';

export class BooksPage {
  constructor(private readonly page: Page) {}

  private get catalog() { return this.page.getByRole('table'); }
  private get titles() { return this.catalog.locator('tbody').getByRole('link'); }

  async open(baseUrl: string) {
    await this.page.goto(`${baseUrl}/books`, { waitUntil: 'domcontentloaded' });
    await expect(this.catalog.getByRole('columnheader', { name: 'Title', exact: true })).toBeVisible();
    await expect(this.titles.first(), 'El catálogo inicial debe contener libros').toBeVisible();
  }

  async search(keyword: string) {
    await this.page.locator('#searchBox').fill(keyword);
  }

  async expectMatches(keyword: string) {
    const term = keyword.toLowerCase();
    await expect.poll(async () => {
      const titles = (await this.titles.allTextContents()).map(title => title.trim());
      return {
        hasResults: titles.length > 0,
        nonMatchingTitles: titles.filter(title => !title.toLowerCase().includes(term)),
      };
    }, { message: `Debe haber resultados y todos los títulos deben contener «${keyword}»` })
      .toEqual({ hasResults: true, nonMatchingTitles: [] });
  }

  async expectEmpty() {
    await expect(this.catalog).toBeVisible();
    await expect(this.catalog.locator('tbody').getByRole('row')).toHaveCount(0);
  }
}
