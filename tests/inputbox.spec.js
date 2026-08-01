const {test,expect}=require('@playwright/test');
test('Input box example',async({page}) =>{

    // Navigate to the page
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register');

    // Assertions
    await expect(page.locator('[id="input-firstname"]')).toBeEmpty();
    await expect(page.locator('[id="input-firstname"]')).toBeVisible();
    await expect.soft(page.locator('[id="input-firstname"]')).toBeEditable();

    // enter data into the input box
    await page.locator('[id="input-firstname"]').fill('Test First Name');


});