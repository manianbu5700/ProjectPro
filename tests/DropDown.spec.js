// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { MultipleSelectPage } from '../Pages/MultipleSelectPage';

test('DropDown List', async ({ page }) => {
const login=new LoginPage(page);
await login.LoginCredential()
await login.SelectDropDown("Apple")
await login.toValidateSingleElement("Apple")

const multi=new MultipleSelectPage(page);
await multi.MultipleSelect('Ant-Man','ta',4)
await multi.validateSelectedOption([ 'Ant-Man', 'The Avengers', 'Batwoman' ])
await page.waitForTimeout(3000)
});


