const{test,expect} = require('@playwright/test')
test('Date Picker Test',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

// 1 way - by using fill

//await page.locator('#datepicker').fill('06/23/2026')

// 2 way - by using date picker

const year = '2021'
const month = 'November'
const date = '1'

await page.click('#datepicker')

while(true)
{
    const currentYear = await page.locator('.ui-datepicker-year').textContent()
    const currentMonth = await page.locator('.ui-datepicker-month').textContent()

    if(currentYear==year && currentMonth==month)
    {
        break;
    }
    
    await page.locator('[title="Prev"]').click()
}

// select a date with loop
const dates = await page.$$("//a[@class='ui-state-default']")

for(const dt of dates)
{
    if(await dt.textContent()==date)
    {
        await dt.click()
        break;
    }
}

// select a date without loop

//await page.click(`//a[@class='ui-state-default'][text()='${date}']`)

    await page.waitForTimeout(5000)
})