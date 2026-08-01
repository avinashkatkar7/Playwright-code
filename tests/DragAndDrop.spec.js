import {test,expect} from '@playwright/test'
test ('Drag and Drop Test', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

const dragme = await page.locator('#draggable');
const drophere = await page.locator('#droppable');

// Approach 1
/*await dragme.hover();
await page.mouse.down();
await drophere.hover();
await page.mouse.up();
*/

// Approach 2
await dragme.dragTo(drophere);


await page.waitForTimeout(5000);

})