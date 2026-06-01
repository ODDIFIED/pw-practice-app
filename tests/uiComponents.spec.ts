import { test, expect } from "@playwright/test";
import { retry } from "rxjs-compat/operator/retry";

test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:4200');
});

test.describe('Form Layout Page', () => {
    test.describe.configure({ retries: 2 }) // Retry failed tests up to 2 times
    test.beforeEach(async ({ page }) => {
        await page.getByRole('link', { name: 'Forms' }).click();
        await page.getByRole('link', { name: 'Form Layouts' }).click();
    });

    test('test Input Field', async ({ page }) => {
        const pullTheForm = page
            .locator('nb-card', { hasText: 'Basic form' })
            .getByRole('textbox', { name: 'Email' });

        await pullTheForm.fill('Testing@gmail.com');
        await pullTheForm.clear();
        await pullTheForm.pressSequentially('Igotthis@gmail.com');

        const inputV = await pullTheForm.inputValue();
        expect(inputV).toContain('Igotthis@gmail.com');

        await expect(pullTheForm).toHaveValue('Igotthis@gmail.com');
    });

    test('Radio Button', async ({ page }) => {
        const findRadio = page.locator('nb-card', { hasText: 'Using the Grid' });

        await findRadio.getByRole('radio', { name: 'Option 1' }).check({ force: true });

        await expect(findRadio.getByRole('radio', { name: 'Option 1' })).toBeChecked();

        await findRadio.getByRole('radio', { name: 'Option 2' }).check({ force: true });

        await expect(findRadio.getByRole('radio', { name: 'Option 1' })).not.toBeChecked();
        await expect(findRadio.getByRole('radio', { name: 'Option 2' })).toBeChecked();
    });

    test('Checkbox', async ({ page }) => {
        await page.getByRole('link', { name: 'Modal & Overlays' }).click()
        await page.getByRole('link', { name: 'Toastr' }).click()

        await page.getByRole('checkbox', { name: 'Prevent arising of duplicate toast' }).check({ force: true })
        const allBoxes = page.getByRole('checkbox')
        for (const box of await allBoxes.all()) {
            await box.uncheck({ force: true });
            expect(await box.isChecked()).toBeFalsy()
        }

    })


    test('list and dropdown', async ({ page }) => {
        const dropdownOption = page.locator('ngx-header nb-select')
        await dropdownOption.click()

        page.getByRole('list') //when list has a UL tag
        page.getByRole('listitem')  //when list has LI tag

        const optionList = page.locator('nb-option-list nb-option')
        await expect(optionList).toHaveText(["Light", 'Dark', 'Cosmic', 'Corporate'])
        await optionList.filter({ hasText: "Cosmic" }).click()
        const header = page.locator('nb-layout-header')
        await expect(header).toHaveCSS('background-color', 'rgb(50, 50, 89)')

        const colors = {
            Light: 'rgb(255, 255, 255)',
            Dark: 'rgb(34, 43, 69)',
            Cosmic: 'rgb(50, 50, 89)',
            Corporate: 'rgb(255, 255, 255)'
        } as const
        const colorKeys = Object.keys(colors) as Array<keyof typeof colors>
        await dropdownOption.click()
        for (const color of colorKeys) {
            await optionList.filter({ hasText: color }).click()
            await expect(header).toHaveCSS('background-color', colors[color])
            if (color != "Corporate")
                await dropdownOption.click()

        }
    })

    test('tooltip', async ({ page }) => {
        await page.getByRole('link', { name: 'Modal & Overlays' }).click()
        await page.getByRole('link', { name: 'Tooltip' }).click()

        const getTooltip = page.locator('nb-card', { hasText: 'Tooltip Placements' })
        await getTooltip.getByRole('button', { name: 'Top' }).hover()

        const useTooltip = await page.locator('nb-tooltip').textContent()
        expect(useTooltip).toContain('This is a tooltip')
    })

    test('dialog', async ({ page }) => {
        await page.getByRole('link', { name: 'Tables & Data' }).click()
        await page.getByRole('link', { name: 'Smart Table' }).click()

        page.on("dialog", dialog => {
            expect(dialog.message()).toBe('Are you sure you want to delete?')
            dialog.accept()

        })
        await page.getByRole('table').locator('tr', { hasText: 'mdo@gmail.com' }).locator('.nb-trash').click()
        await expect(page.locator('table tr').first()).not.toHaveText('mdo@gmail.com')
    })

    test('web Tables', async ({ page }) => {
        await page.getByRole('link', { name: 'Tables & Data' }).click()
        await page.getByRole('link', { name: 'Smart Table' }).click()

        const getEdit = page.getByRole('row', { name: 'mdo@gmail.com' })
        await getEdit.locator('.nb-edit').click()
        await page.locator('input-editor').getByPlaceholder('E-mail').clear()
        await page.locator('input-editor').getByPlaceholder('E-mail').fill('david@gmil.com')
        await page.locator('.nb-checkmark').click()

        // get data from a specific column
        await page.locator('.ng2-smart-pagination-nav').getByText('2').click()

        const locRow = page.locator('tr').filter({ has: page.locator('td').last(), hasText: '11' })

        await locRow.locator('td').first().locator('.nb-edit').click()
        const newEmail = page.locator('input-editor').getByPlaceholder('E-mail')
        await newEmail.clear()
        await newEmail.fill('mp3a2gmail.com')
        await page.locator('.nb-checkmark').click()
        await expect(locRow.locator('td').nth(5)).toHaveText('mp3a2gmail.com')

        const ageList = [19, 30, 40, 200]
        const ageInput = page.locator('input-filter').getByPlaceholder('Age')

        for (let age of ageList) {
            await ageInput.clear()
            await ageInput.fill(age.toString())
            const rows = page.locator('tbody tr')

            if (age === 200) {
                await expect(page.getByRole('table')).toContainText('No data found')
            } else {
                await expect(rows).not.toHaveCount(0)
                await expect(rows.first().locator('td').last()).toHaveText(age.toString())
                for (const row of await rows.all()) {
                    await expect(row.locator('td').last()).toHaveText(age.toString())
                }
            }
        }
    })



    test('datepickTwo', async ({ page }) => {
        await page.getByRole('link', { name: 'Forms' }).click();
        await page.getByRole('link', { name: 'Datepicker' }).click();

        const getDateRange = page.locator(' ngx-datepicker nb-card nb-card-body ')
        const getRange = getDateRange.getByPlaceholder("Range Picker")
        await getRange.click()

        const date = new Date()
        const tomorrow = new Date()
        tomorrow.setDate(date.getDate() + 1)
        const todaysDate = date.getDate().toString()
        const tomorrowDate = tomorrow.getDate().toString()
        const shortDate = date.toLocaleString('En-US', { month: 'short' })
        const longDate = date.toLocaleString('En-US', { month: "long" })
        const year = date.getFullYear()
        const confirmDate = `${shortDate} ${todaysDate}, ${year} - ${shortDate} ${tomorrowDate}, ${year}`

        let holdCalnfo = await page.locator('nb-card nb-calendar-view-mode').textContent()
        const holdCalDate = ` ${longDate} ${year} `
        while (!holdCalnfo?.includes(holdCalDate)) {
            await page.locator('nb-calendar-pageable-navigation .ng-reflect-icon="chevron-right-outline"').click()
            holdCalnfo = await page.locator('nb-card nb-calendar-view-mode').textContent()
        }

        await page.locator("nb-calendar-day-picker nb-calendar-range-day-cell:not(.bounding-month)").getByText(todaysDate, { exact: true }).first().click()
        await page.locator("nb-calendar-day-picker nb-calendar-range-day-cell:not(.bounding-month)").getByText(tomorrowDate, { exact: true }).click()

        await expect(getRange).toHaveValue(confirmDate)
    })

    test("indicator", async ({ page }) => {
        // Update Attribute
        // const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle ' ,)
        // await tempGauge.evaluate(Node =>{
        //     Node.setAttribute('cx', '232.6309')
        //     Node.setAttribute('cy', '232.6309')
        // })
        // await tempGauge.click()

        // Mouse Movement
        const tempMouse = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
        await tempMouse.scrollIntoViewIfNeeded()

        const box = await tempMouse.boundingBox()
        if (box) {
            const x = box.x + box.width / 2
            const y = box.y + box.height / 2
            await page.mouse.move(x, y)
            await page.mouse.down()
            await page.mouse.move(x + 100, y) // Move right by 100 pixels
            await page.mouse.move(x + 100, y + 100) // Move right by another 100 pixels
            await page.mouse.up()
            await expect(tempMouse).toHaveText('30 Celsius')
        }

    })
})
