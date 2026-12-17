import 'dotenv/config';
import {Before,After,World,setWorldConstructor,setDefaultTimeout,Status} from '@cucumber/cucumber';
import {chromium,Browser,BrowserContext,Page} from '@playwright/test';
export class TestWorld extends World {
  browser!: Browser; context!: BrowserContext; page!: Page;
  base = (process.env.BASE_URL || 'https://demoqa.com').replace(/\/$/,'');
  keyword = process.env.BOOK_KEYWORD || 'Git';
}
setWorldConstructor(TestWorld);
setDefaultTimeout(60000);
Before(async function(this: TestWorld){
  this.browser=await chromium.launch({headless:process.env.HEADLESS!=='false'});
  this.context=await this.browser.newContext();
  this.page=await this.context.newPage();
});
After(async function(this: TestWorld,scenario){
  try { if(scenario.result?.status===Status.FAILED && this.page) await this.attach(await this.page.screenshot({fullPage:true}),'image/png'); }
  finally { await this.browser?.close(); }
});
