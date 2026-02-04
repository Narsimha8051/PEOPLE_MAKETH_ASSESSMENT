const {test,expect}=require("@playwright/test");

test.beforeEach(async ({ page }) => {
    await page.goto("https://app.humigy.com/");
    await page.getByPlaceholder("Email").fill("subramanids786@gmail.com");
    await page.getByPlaceholder("Password").fill("Narsi@123");
    await page.getByRole('button',{name:"Continue"}).click();
});

test("Dashboard Load",async({page})=>{
    await expect(page.getByText("Narasimha Murthy D S")).toBeVisible();

});

test("Navigation Menu Works",async({page})=>{
    await page.getByText("Patients").click();
    await expect(page).toHaveURL("https://app.humigy.com/health-clinic/patients");

});

test("Logout Functionality",async({page})=>{
    await page.getByText("Log Out").click();
    await expect(page).toHaveURL("https://app.humigy.com/");

});


