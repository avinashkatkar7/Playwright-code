const{test,expect}=require('@playwright/test');
test('Actitime Login Test', async({page})=>{

    // open browser and url
    await page.goto('https://online.actitime.com/abc/login.do');

    // enter username using id
    await page.locator('#username').fill('speedwaytech74@gmail.com');

    // enter password 
    await page.locator('[name="pwd"]').fill('Sujeet@123');

    // click on login button
    await page.locator('#loginButton').click();
   
    // click on prifile
    await page.locator('[data-testid="popup_menu_button_profile"]').click();

    // click on logout
    await page.getByText('Logout').click();

});