const{test,expect} = require('@playwright/test')
test('Handle Web Table', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    const table = await page.locator('#productTable')

    // Total number of rows and columns
    const columns = await table.locator('thead tr th')
    console.log('Total no of columns: ', await columns.count())
    expect(await columns.count()).toBe(4)

    const rows = await table.locator('tbody tr')
    console.log('Total no of Rows: ',await rows.count())
    expect(await rows.count()).toBe(5)

    // select specific row by using filter and select check box
   /* const matchedRow = await rows.filter({
        has: page.locator('td'),
        hasText: 'Laptop'
    })
    await matchedRow.locator('input').check()
    */

    // select multiple rows by using reusable function

        async function selectmultipleProducts(rows,page,name) {
        const matchedRow = await rows.filter({
        has: page.locator('td'),
        hasText: name
    })
    await matchedRow.locator('input').check()        
    }
    
    // calling the function

    await selectmultipleProducts(rows, page, 'Smartphone')
    await selectmultipleProducts(rows, page, 'Smartwatch')

    // read and print the data from each row and print it using loop
    for(let i=0;i<await rows.count();i++)
    {
        const row=rows.nth(i)
        const tds = row.locator('td')
        for(let j=0;j<await tds.count()-1;j++)
        {
            console.log(await tds.nth(j).textContent())
        }
    }
// pagenation and read the data from all the pages in table
    const pages = await page.locator('#pagination li a')
    console.log('Total No of Pages: ',await pages.count())

    for(let p=0; p<await pages.count();p++)
    {
        if(p>0)
        {
            await pages.nth(p).click()
        }

        for(let i=0;i<await rows.count();i++)
    {
        const row=rows.nth(i)
        const tds = row.locator('td')
        for(let j=0;j<await tds.count()-1;j++)
        {
            console.log(await tds.nth(j).textContent())
        }
    }
        //await page.waitForTimeout(3000)
    }

    
    await page.waitForTimeout(5000)

})