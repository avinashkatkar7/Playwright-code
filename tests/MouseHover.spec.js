import { test,expect } from '@playwright/test'
test('Mouse Hover Action Test',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    const PointMe_Button = await page.locator('//button[@class="dropbtn"]')
    const Laptop = await page.locator('//a[text()="Laptops"]')

    await PointMe_Button.hover()
    await Laptop.hover()
    
    await page.waitForTimeout(5000)
})