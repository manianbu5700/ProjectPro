import {test,expect}from "@playwright/test"

test('Login Dropdown',async({page})=>{
    await page.goto("https://www.flipkart.com/")
    await page.locator('//span[text()="Login"]').hover()
    await page.locator("//a[@title='My Profile']").click()
    await page.waitForTimeout(3000)

})