 import { test, expect } from "../../fixtures/page-manager.fixture";
 import { faker } from "@faker-js/faker";

 test.beforeEach(async ({ page }) => {
     await page.goto('http://localhost:4200');
 });

 test("navigate through pages", async ({ pageManager }) => {
    await pageManager.navigateTo().FormsDropdown();
    await pageManager.navigateTo().modalDropdown();
    await pageManager.navigateTo().SmartTableDropdown();
    await pageManager.navigateTo().TooltipDropdown();
    await pageManager.navigateTo().DatepickerDropdown();
 });

 test("navigate to datepicker and select date range", async ({ pageManager }) => {
    const randomName = faker.person.fullName();
    const randomEmail  = `${randomName.replace(' ', '.')}@example.com`;
    await pageManager.navigateTo().FormsDropdown();
    await pageManager.onLoginForm().usingTheGridLogin("test@example.com", "password", "Option 1");
    await pageManager.onLoginForm().usingInlineFormLogin(randomEmail, randomName, true);
   //  await pageManager.navigateTo().DatepickerDropdown();
   //  await pageManager.onDatePickerPage().selectDateFromSinglePicker(5);
   //  await pageManager.onDatePickerPage().selectDatebyRange(3, 4);
 });