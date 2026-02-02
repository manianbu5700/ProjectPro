import {test} from '@playwright/test'
test('Window Handling', async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto("https://www.amazon.in/")
    await page.locator("//input[@name='field-keywords']").fill("iphone")
    await page.locator("//input[@type='submit']").click()
    
    
    const productXpath="//h2[text()='Results']//ancestor::div[@data-cel-widget='search_result_1']//following-sibling::div[@role='listitem']//descendant::h2[contains(@aria-label,'iPhone 16 Pro Max ')and contains(@aria-label,'White Titanium')]"

    while(true){
        if(await page.locator(productXpath).count()>0){
    const [newPage]=await Promise.all([context.waitForEvent("page"), //const arr=[12,13,14,15]  const [a,b]=arr arr.sort((a,b)=>a-b)

        // page.click("(//h2[contains(@aria-label,'iPhone 16 Pro Max ')])[1]")
        page.locator(productXpath).click()
    ])
    await newPage.waitForLoadState()
    const title=await newPage.title()
    console.log(title)
    break;
}
const nextButton=page.locator('//a[contains(@class,"s-pagination-next")]')
if(await nextButton.isEnabled()){
    await nextButton.click()
    page.waitForLoadState("networkidle")
}else{
    throw new Error("Product not found in any page")
}
    }
})