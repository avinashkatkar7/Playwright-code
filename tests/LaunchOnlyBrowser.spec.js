const{test,expect}=require('@playwright/test');
const{chromium}=require('@playwright/test');

test('Launch only browser',async()=>{
    
const browser = await chromium.launch({
    //headless: false,
    //slowMo: 3000,
    //args: ['--start-maximized']


});
//await browser.close();

});