import { Page } from "@playwright/test";


export class NavigationPage {

    readonly page: Page;
    
    constructor(page: Page) {
        this.page = page;
    }

    async FormsDropdown() {
        await this.navigateGroupItem('Forms');
        await this.page.getByRole('link', { name: 'Form Layouts' }).click();
    }
    async modalDropdown() {
        await this.navigateGroupItem('Modal & Overlays');
        await this.page.getByRole('link', { name: 'Toastr' }).click()
    }

    async SmartTableDropdown() {
        await this.navigateGroupItem('Tables & Data');
        await this.page.getByRole('link', { name: 'Smart Table' }).click()
    }
    async TooltipDropdown() {
        await this.navigateGroupItem('Modal & Overlays');
        await this.page.getByRole('link', { name: 'Tooltip' }).click()
    }
    async DatepickerDropdown() {
        await this.navigateGroupItem('Forms');
        await this.page.getByRole('link', { name: 'Datepicker' }).click();
    }


    private async navigateGroupItem(groupItem: string) {
        const groupItemLocator = this.page.getByTitle(groupItem);
        const isExpanded = await groupItemLocator.getAttribute('aria-expanded');
        if (isExpanded === 'false') {
            await groupItemLocator.click();
        }
    }
}