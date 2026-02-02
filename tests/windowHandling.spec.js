import { test } from '@playwright/test';

test("Window", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.amazon.in/");
    const searchBox = await page.locator("//input[@id='twotabsearchtextbox']");
    await searchBox.fill("iphone");
    const serachBtn = await page.locator("//input[@type='submit']");
    await serachBtn.click();
    // await page.pause()


    const [newPage] = await Promise.all([
        context.waitForEvent("page"),
        page.click('//h2[text()="Results"]//ancestor::div[@data-cel-widget="search_result_1"]//following-sibling::div[@role="listitem"]//descendant::h2[contains(@aria-label,"Sponsored Ad - iPhone 17 Pro Max")]')
    ]);
    await newPage.waitForLoadState();
    const title = await newPage.title();
    console.log(title)

    await page.bringToFront();

})