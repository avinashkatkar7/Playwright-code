const {test,expect}=require('@playwright/test');
test('Radio button and check box testing',async({page})=>{

    // Navigate to the page
    await page.goto('https://tutorialsninja.com/demo/index.php?route=account/register');

    // Add Assertions
    const rdobtn = await page.locator('input[name="newsletter"][value="1"]');
    //await expect(rdobtn).toBeChecked();
    

    // Click on the radio button
   await page.locator('input[name="newsletter"][value="1"]').check();
   //await expect(await page.locator('input[name="newsletter"][value="1"]')).toBeChecked();
   await expect(rdobtn).toBeChecked();

   // click on the check box
   await page.locator('[name="agree"]').check();
   await expect(page.locator('[name="agree"]')).toBeChecked();
   //await expect(page.locator('[name="agree"]')).ischecked().toBeTruthy();



});