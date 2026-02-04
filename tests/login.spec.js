const {test,expect}=require('@playwright/test');

test("Valid Web Login",async({page})=>{
    await page.goto("https://app.humigy.com/");
    await page.getByPlaceholder("Email").fill("subramanids786@gmail.com");
    await page.getByPlaceholder("Password").fill("Narsi@123");
    await page.getByRole('button',{name:"Continue"}).click();
    await page.waitForLoadState("domcontentloaded");
    await expect(page).toHaveURL("https://app.humigy.com/health-clinic/appointments");
});

test("Invalid Login",async ({page})=>{
    await page.goto("https://app.humigy.com/");
    await page.getByPlaceholder("Email").fill("subramanids786@gmail.com");
    await page.getByPlaceholder("Password").fill("Narsimha@123");
    await page.getByRole('button',{name:"Continue"}).click();
    await expect(page.locator("p.text-sm").first()).toBeVisible();


});

test("Empty Login Validation",async ({page})=>{
    await page.goto("https://app.humigy.com/");
    await page.getByRole('button',{name:"Continue"}).click();
        await expect(page.locator("p.text-sm").last()).toBeVisible();



});

test("Get Title",async ({page})=>{
    await page.goto("https://app.humigy.com/");
    await page.getByPlaceholder("Email").fill("subramanids786@gmail.com");
    await page.getByPlaceholder("Password").fill("Narsimha@123");
    await page.getByRole('button',{name:"Continue"}).click();
    console.log(await page.title());
});

