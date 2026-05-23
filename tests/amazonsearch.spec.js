const{test,expect} = require('@playwright/test');
test('Amazon Search',async({page})=>{

// open browser & URL
await page.goto('https://www.amazon.com/');

// search apple product
await page.getByPlaceholder('Search Amazon').fill('iphone');
await page.locator('//input[@value="Go"]').click();













})