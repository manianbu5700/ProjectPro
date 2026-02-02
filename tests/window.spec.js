import{test}from '@playwright/test'
test('window',async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto('https://www.amazon.in/')
    await page.locator('//input[@name="field-keywords"]').fill("iphone17")
    await page.locator('//input[@type="submit"]').click()
// await page.pause()

    const [newPage]=await Promise.all([
        context.waitForEvent("page"),
        page.locator('//h2[text()="Results"]//ancestor::div[@data-cel-widget="search_result_2"]//following-sibling::div[@role="listitem"]//descendant::h2[contains(@aria-label,"Sponsored Ad - iPhone 16")]')
    ])
    await newPage.waitForLoadState()
    const title=newPage.title()
    console.log(title)

})