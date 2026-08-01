const{test,expect} = require('@playwright/test')
test('Frames Handling', async({page})=>{

    await page.goto('https://speedwaytech.co.in/testing/frames/frames.html')
    // Get all frames 
    const allFrames = await page.frames();
    console.log("Total number of Frames: ", allFrames.length);

    // first approach using Name or URL
    //const frame1 = await page.frame({url:'https://speedwaytech.co.in/testing/frames/frame1.html'})
    const frame1 = await page.frame({url:'https://speedwaytech.co.in/testing/frames/frame2.html'})
    await frame1.fill("[name='name1']",'Avinash')
    await frame1.check("[name='rep']")

    // Second Approach using frameLocator
    const frameloc = await page.frameLocator("frame[src='frame3.html']").locator("input[name='check']");
    await frameloc.check();


    await page.waitForTimeout(5000)
})