import { test,expect } from '@playwright/test'
test('Right Click Test', async({page})=>{

    page.goto('https://testautomationpractice.blogspot.com/');

    const rightclick = await page.locator('//a[@id="apple"]')
    await rightclick.click({rightclick:'right'})
    await page.waitForTimeout(5000)
})