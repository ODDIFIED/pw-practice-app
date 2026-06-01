

import { Page } from '@playwright/test'

export class loginForm {
    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async usingTheGridLogin(email: string, password: string, optionName: string) {
        const usingGridForm = this.page.locator('nb-card').filter({ hasText: 'Using the Grid' })
        await usingGridForm.getByPlaceholder("Email").fill(email)
        await usingGridForm.getByPlaceholder("Password").fill(password)
        await usingGridForm.locator('nb-radio').filter({ hasText: optionName }).click()
        await usingGridForm.getByRole('button', { name: 'Sign in' }).click()
    }

    async usingInlineFormLogin(name: string, email: string, RememberMe: boolean) {
        const usingInlineForm = this.page.locator('nb-card').filter({ hasText: 'Inline Form' })
        await usingInlineForm.getByPlaceholder("Jane Doe").fill(name)
        await usingInlineForm.getByPlaceholder("Email").fill(email)
        if (RememberMe) {
            await usingInlineForm.locator('nb-checkbox').click()
        }

        await usingInlineForm.getByRole('button', { name: 'Submit' }).click()
    }
}