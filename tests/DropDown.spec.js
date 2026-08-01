const{test,expect} = require('@playwright/test');

test('Drop Down Hndleing', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(5000);

    // multiple ways to select the drop down value
   /*
    await page.locator('#country').selectOption({label:'Germany'}); // select by label
    await page.waitForTimeout(3000);
    await page.locator('#country').selectOption('United States'); //  by visible text
    await page.waitForTimeout(3000);
    await page.locator('#country').selectOption({value:'uk'}); // select by value
    await page.waitForTimeout(3000);
    await page.locator('#country').selectOption({index:5}); // select by index
    await page.waitForTimeout(3000);
    await page.selectOption('#country','france'); // select by value without using locator
    await page.waitForTimeout(3000);
    */

    // check number of options in the drop down
    const options = await page.locator('#country option');
   /* for(let i=0; i< await options.count(); i++){
        console.log(await options.nth(i).textContent());
    } */

       /* const count = await options.count();
        console.log('Total options in the drop down: ' + count); */

       /* const options1 = await page.$$('#country option');
        console.log("total options: " +options1.length);
        await expect(options1.length).toBe(10); // assertion to check the number of options in the drop down
        */

        /* const content = await page.locator('#country').textContent();
        await expect(content.includes('Japan')).toBeTruthy(); // assertion to check if the drop down contains a specific value
        */

        const options2 = await page.$$('#country option');
        for(const option of options2)
        {
            let value = await option.textContent();
            if(value.includes('Japan'))
            {
                await page.waitForTimeout(5000);
                await page.selectOption("#country",{label:value});
                break;
            }
        }
            await page.waitForTimeout(5000);
});