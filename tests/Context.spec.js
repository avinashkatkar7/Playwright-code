const{test,expect, chromium} = require('@playwright/test');
test('context test',async()=>{

const browser = await chromium.launch();
//await page.goto('https://www.google.com/')
//await page.waitForTimeout(5000)

//(await chromium.launch()).newContext();

const context = await browser.newContext();
const page = await context.newPage();

await page.goto('https://www.google.com/')

await page.waitForTimeout(5000)

})