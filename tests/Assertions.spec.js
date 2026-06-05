const {test,ecpect} = require('@playwright/test');
test('Asserton Test',async ({page})=>{

await page.goto('https://practice.expandtesting.com/login');

// toHaveURL Assertion
await expect(page).toHaveURL('https://practice.expandtesting.com/login');

//toHavetitle Assertion
await expect(page).toHaveTitle('Test Login Page for Automation Testing Practice');

});