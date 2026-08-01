import {test,expect} from '@playwright/test'
test('Test Double Click', async({page})=>{

page.goto('https://testautomationpractice.blogspot.com/');

const doubleclick = await page.getByRole('button',{name:'Copy Text'})
await doubleclick.dblclick();


expect(await page.locator('#field2')).toHaveValue('Hello World!');

await page.waitForTimeout(5000);

})