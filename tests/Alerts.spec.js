const {test,expect} = require('@playwright/test');
test('Simple alerts Handling Test', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
// 1- Handle simple ALert
    // Enabling dialog window handler
    page.on('dialog', async(dialog)=>{
        console.log(dialog.type())
        await page.waitForTimeout(5000)
        expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept()
    })
    await page.waitForTimeout(5000)
    await page.click('#alertBtn');
})

test('Confirmation Alert Handling Test', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    // 2- Handle confirmation alert
// Enabling dialog window handler
page.on('dialog',async(dialog)=>{
expect(dialog.type())
expect(dialog.message()).toContain('Press a button!')
await dialog.dismiss()

})
await page.waitForTimeout(5000)    
await page.click('#confirmBtn')

})    

// 3- Handle Prompt Alert
// Enabeling dialog window handler

test('Prompt Alert Handling Test',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/')

page.on('dialog',async(dialog)=>{
expect(dialog.type())
expect(dialog.message()).toContain('Please enter your name:')
await dialog.accept('Avinash')

})
await page.click('#promptBtn')
await page.waitForTimeout(5000)


})
