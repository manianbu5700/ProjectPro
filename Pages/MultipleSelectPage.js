
import { expect } from "@playwright/test";
export class MultipleSelectPage{
    constructor(page){
        this.page=page;
        // this.superheros="//select[@id='superheros']"
        // // this.ListOfHeros=[{label:'Ant-Man'},{value:'ta'},{index:4}]
        // this.optioncheck='option:checked'
        this.superHeros = page.locator("//select[@id='superheros']");


    }

    async MultipleSelect(HeroOne,HeroTwo,HeroThree){
//         const store=await this.page.locator(this.superheros)
//   await store.selectOption([{label:val1},{value:val2},{index:val3}])
//   const alltext=await store.locator(this.optioncheck).allTextContents()
//   console.log(alltext)
  await this.superHeros.selectOption([{label:HeroOne},{value:HeroTwo},{index:HeroThree}]);
    }

    async validateSelectedOption(expValue){
        const exp=await this.superHeros.locator("option:checked").allTextContents()
        console.log(exp)
        expect(exp).toEqual(expValue)
    }

}

