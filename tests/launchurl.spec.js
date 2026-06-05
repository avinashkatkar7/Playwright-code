const{test,expect}=require('@playwright/test');
test('Launch Google URL',async({page})=>{

await page.goto('https://speedwaytech.co.in/testing-02/PracticeAutomation/');

await page.close();


})
