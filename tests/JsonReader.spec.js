import {test} from '@playwright/test'
import {login} from "./../Pages/login.json";

test('Window Handling', async({page})=>{
await page.locator(login.email);
})