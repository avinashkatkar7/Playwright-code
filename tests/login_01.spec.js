import { test, expect } from '@playwright/test';
test('Login Page', async ({ page }) => {

    // open browser and url
    await page.goto('https://practice.expandtesting.com/login');
    
    // enterr user name by css selector using id
    await page.locator('#username').fill('practice');

    // enter password by css selector using name
    await page.locator('[name="password"]').fill('SuperSecretPassword!');

    // click on login button by css selector using id
    await page.locator('#submit-login').click();

    // apply assertion
    try
        {
    await expect(page.getByText('Hi, practice!')).toBeVisible();
    console.log('Assertion passed: Login successful');
        }
catch(error)
        {
    console.log('Assertion failed: Login failed');
        }


    // click on Logout
    //await page.locator('[class="icon-2x icon-signout"]').click();
    











});