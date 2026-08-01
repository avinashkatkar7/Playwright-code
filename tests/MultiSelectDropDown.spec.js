const test = require('@playwright/test');

test('MultiSelect Drop down Test',async({page})=>{

await page.goto('https://demoqa.com/select-menu');

// select multiple options from the drop down (Bootstrap drop down)
//await page.locator('(//div[@class="css-13cymwt-control"])[3]').click();

const options = await page.$$('(//div[@class="css-13cymwt-control"])[3]')
for(let option of options)
{
    let value = await option.textContent();

    if(value.includes('Green')||value.includes('Blue'))
    {
        await option.click();
    }

}

await page.waitForTimeout(5000);

});