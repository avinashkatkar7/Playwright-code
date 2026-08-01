import {test,expect} from '@playwright/test'

test('Keyboard Actions', async({page})=>{

await page.goto('https://gotranscript.com/text-compare');

const textbox01 = await page.getByPlaceholder('Paste one version of the text here.');
await textbox01.fill('Welcome');

//const textbox02 = await page.getByPlaceholder('Paste another version of the text here.');

// Ctrl + A
await page.keyboard.press('Control+A');

// Ctrl + C
await page.keyboard.press('Control+C');

// Tab
await page.keyboard.down('Tab');
await page.keyboard.up('Tab');

// Ctrl + V
await page.keyboard.press('Control+V');

await page.waitForTimeout(5000);

})