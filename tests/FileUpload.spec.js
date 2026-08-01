const {test,expect} = require('@playwright/test')
test('File Upload - Single', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');
await page.locator('#singleFileInput').setInputFiles('C:/Users/admin/PlaywrightProject/tests/UploadFiles/IMG_01.jpg');
await page.waitForTimeout(5000);

})

test('File Upload - Multiple', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('#multipleFilesInput').setInputFiles(['tests/UploadFiles/IMG_01.jpg',
        'tests/UploadFiles/IMG_02.jpg']);
    await page.waitForTimeout(5000);
})