import { Page } from "@playwright/test";
import { NavigationPage } from "../page-Object/navigationPage.spec";
import { DatepickRangePage } from "../page-Object/datepickRangePage";
import { loginForm } from "./loginForm";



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