import { Page } from "@playwright/test";
import { NavigationPage } from "./navigation.page";
import { DatepickRangePage } from "./datepicker.page";
import { loginForm } from "./login-form.page";



export class PageManager {
    private readonly page: Page;
    private readonly navigationPage: NavigationPage;
    private readonly datePickerPage: DatepickRangePage;
    private readonly loginForm: loginForm;

    constructor(page: Page) {
        this.page = page
        this.navigationPage = new NavigationPage(this.page)
        this.datePickerPage = new DatepickRangePage(this.page)
        this.loginForm = new loginForm(this.page)
    }

    navigateTo() {
        return this.navigationPage;
    }

    onDatePickerPage() {
        return this.datePickerPage;
    }

    onLoginForm() {
        return this.loginForm;
    }
   
}