import { expect } from "@playwright/test";

export class LoginPage{
   constructor(page){
    this.page=page;
    // this.fruite='//select[@id="fruits"]'
    // this.label={label:"Apple"}
    // this.optioncheck="option:checked"
     this.fruits=page.locator('//select[@id="fruits"]')


   } 

async LoginCredential(){
      await this.page.goto('https://letcode.in/dropdowns');

}

async SelectDropDown(singleVal){
   
  await this.fruits.selectOption({label:singleVal})
  
}
async toValidateSingleElement(expValue){
  const selectFruit=await this.fruits.locator("option:checked").textContent()
  console.log(selectFruit)
  expect(selectFruit).toEqual(expValue)
}

}