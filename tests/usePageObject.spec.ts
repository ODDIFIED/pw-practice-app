 import { test } from "@playwright/test";
 import {PageManager} from "../page-Object/pageManager";
 import { faker } from "@faker-js/faker";

 test.beforeEach(async ({ page }) => {
     await page.goto('http://localhost:4200');
 });

 test("navigate through pages", async ({ page }) => {
    const pm = new PageManager(page);
    await pm.navigateTo().FormsDropdown();
    await pm.navigateTo().modalDropdown();
    await pm.navigateTo().SmartTableDropdown();
    await pm.navigateTo().TooltipDropdown();
    await pm.navigateTo().DatepickerDropdown();
 });

 test("navigate to datepicker and select date range", async ({ page }) => {
    const pm = new PageManager(page);
    const randomName = faker.person.fullName();
    const randomEmail  = `${randomName.replace(' ', '.')}@example.com`;
    await pm.navigateTo().FormsDropdown();
    await pm.onLoginForm().usingTheGridLogin("test@example.com", "password", "Option 1");
    await pm.onLoginForm().usingInlineFormLogin(randomEmail, randomName, true);
   //  await pm.navigateTo().DatepickerDropdown();
   //  await pm.onDatePickerPage().selectDateFromSinglePicker(5);
   //  await pm.onDatePickerPage().selectDatebyRange(3, 4);
 });