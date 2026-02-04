const {test,expect}=require("@playwright/test");

test.beforeEach(async ({ page }) => {
    await page.goto("https://app.humigy.com/");
    await page.getByPlaceholder("Email").fill("subramanids786@gmail.com");
    await page.getByPlaceholder("Password").fill("Narsi@123");
    await page.getByRole('button',{name:"Continue"}).click();
});

test("Select Doctor",async({page})=>{
    await page.getByText("Patients").click();
    await page.getByRole("button",{name:"Doctor"}).click();
    await page.getByText("Dr. Meena - Orthapedic").click();
});

test("Select Date",async({page})=>{
    await page.getByText("Patients").click();
    await page.getByText("Today").click();
    await page.getByText("Choose Date").click();
    await page.locator(":text-is('5')").click();

});

test("Select Checkbox",async({page})=>{
    await page.getByText("Patients").click();
    await page.locator('button:has-text("Status")').click();
    await page.getByText("New Patient").first().click();

});
