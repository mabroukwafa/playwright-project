import { After, AfterAll, Before, BeforeAll, Status } from "@cucumber/cucumber";
import { Browser, firefox } from "@playwright/test";
import { pageFixture } from "./browserContextFixture";


let browser: Browser
// BeforeAll runs one before all scenarios 
BeforeAll(async function(){
    

})
//afterall scenarios
AfterAll(async function(){

})

//before each scenario 
Before(async function(){
    browser= await firefox.launch({headless: false});
    pageFixture.context= await browser.newContext()
    pageFixture.page = await pageFixture.context.newPage()
    
})

//after each scenario 
After(async function({pickle, result}){
    if(result?.status== Status.FAILED){
        if(pageFixture.page){
            const screenshotPath = `./reports/screenshots/${pickle.name}-${Date.now()}.png`;
            const image= await pageFixture.page.screenshot({
                path: screenshotPath,
                type: 'png',
            });
            await this.attach(image, 'image/png');
        }
    } else{
        console.error('pageFixture.page in undefined');
    }
    await pageFixture.page.close();
    await browser.close()

})