import { test, expect } from "@playwright/test";

test.beforeEach('testfirst', async ({ page }) => {
    await page.goto('http://localhost:4200');
    await page.getByRole('link', { name: 'Forms' }).click();
    await page.getByRole('link', { name: "Form Layouts" }).click();
})

test('first check', async ({ page }) => {
    await page.getByRole('link', { name: 'Auth' }).click()
    await page.getByRole('link', { name: 'Login' }).click()
})

test('Extracting Value', async ({ page }) => {
    // get input value
    const recipentForm = page.locator('nb-card', { hasText: 'Form without labels' });
    const recipentField = recipentForm.getByRole('textbox', { name: 'Recipients' })
    await recipentField.fill('Alaska11');
    const RecipientValue= await recipentField.inputValue()

    expect(RecipientValue).toEqual('Alaska11')
    // get attribute value
    const place = await recipentField.getAttribute('placeholder')
    expect(place).toEqual('Recipients')

    // get single text 
    const buutonValue = recipentForm.getByRole('button', {name: 'Send'});
    const btFinal = await buutonValue.textContent()

    expect(btFinal).toContain('Send')

    // get the value of mutiple element used across a pge
    const overallPage = page.locator('nb-checkbox')
    const checkAll = await overallPage.allTextContents()

    expect (checkAll).toContain("Check me out")
})