import {test,expect}from "@playwright/test"

test('Login Dropdown',async({page})=>{
    
    
})

//X-path using contains-------------->//h2[contains(@ariel-label,"iPhone 17 Pro Max")]
//X-path using passed index value to fetch the content from dom--------------->(//h2[contains(@ariel-label,"iPhone 17 Pro Max")])[1]

//Dynamic X-path

//ancestor
//Parent
//child
//descendant
//following-sibling
//preceding-sibling
////h2[text()='Results']//ancestor::div[@data-cel-widget="search_result_1"]//following-sibling::div[@role="listitem"]//descendant::h2[contains(@aria-label,"Sponsored Ad - iPhone 17 Pro Max 2")]