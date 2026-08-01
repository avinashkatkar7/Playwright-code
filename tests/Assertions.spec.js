const {test,expect} = require('@playwright/test');
test('Asserton Test',async ({page})=>{

await page.goto('https://practice.expandtesting.com/login');

/*
// hard assertion
// toHaveURL Assertion
await expect(page).toHaveURL('https://practice.expandtesting.com/login');

//toHavetitle Assertion
await expect(page).toHaveTitle('Test Login Page for Automation Testing Practice');

//tobeVisible Assertion
const logo = page.getByText('Test Login page for Automation Testing Practice');
await expect(logo).toBeVisible()
});
*/

// Soft Assertion
// toHaveURL Assertion
await expect.soft(page).toHaveURL('https://practice.expandtesting.com/loginn');

//toHavetitle Assertion
await expect.soft(page).toHaveTitle('Test Login Page for Automation Testing Practice');

//tobeVisible Assertion
const logo = page.getByText('Test Login page for Automation Testing Practice');
await expect.soft(logo).toBeVisible()
});

