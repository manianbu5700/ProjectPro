import {test,expect} from '@playwright/test'
// test('new functionality',async({page})=>{
//     await page.goto("https://www.facebook.com/")
//     await page.getByLabel('Email address or phone number').fill("manish")
//     await page.getByRole('button')
//     await page.waitForTimeout(3000)
//     await page.locator('//input[@name="email"]').fill("manish")
//     await page.locator('//input[@type="password"]').fill("manish123")
//     await page.locator('//button[@name="login"]').click()
//     await page.waitForTimeout(3000)
// })

test('Alert',async({page})=>{
    await page.goto('https://demo.automationtesting.in/Alerts.html')
    await page.once('dialog',async(dialog)=>{
    console.log("Simple Message:",dialog.message())
    await dialog.accept()
    })
    await page.locator('//button[@onclick="alertbox()"]').click()

    await page.locator('(//a[@class="analystic"])[2]').click()

    await page.once('dialog',async(dialog)=>{
        console.log("Confirm Alert:",dialog.message())
        await dialog.accept()
    })
    await page.locator('//button[@onclick="confirmbox()"]').click()

    await page.locator('(//a[@class="analystic"])[3]').click()

    await page.once('dialog',async(dialog)=>{
        console.log("default text:",dialog.defaultValue())
        console.log("Prompt Alert:",dialog.message())
        await dialog.accept('abc')
    })

    await page.locator('//button[@onclick="promptbox()"]').click()

    const txt=await page.locator('//p[@id="demo1"]').textContent()
    await expect(txt).toContain('abc')
    
    
   
})