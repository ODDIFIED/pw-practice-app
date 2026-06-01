import { expect, Page } from "@playwright/test"


export class DatepickRangePage {
    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }



    async selectDateFromSinglePicker(numberOfdays: number) {
        const rangeInput = this.page.getByPlaceholder("Form Picker")
        await rangeInput.click()

        const expectValue = await this.selectDateFromCalendar(numberOfdays)
        await expect(rangeInput).toHaveValue(expectValue)
        return expectValue
    }

    async selectDatebyRange(startDate: number, endDate: number) {
        const rangeInput = this.page.getByPlaceholder("Range Picker")
        await rangeInput.click()

        const StartRange = await this.selectDateFromCalendar(startDate)
        const EndRange = await this.selectDateFromCalendar(endDate)

        await expect(rangeInput).toHaveValue(`${StartRange} - ${EndRange}`)
    }

 

       private async selectDateFromCalendar(numberOfdays: number) {
      const date = new Date();
      const future = new Date();
      future.setDate(date.getDate() + numberOfdays);

      const day = future.getDate().toString();
      const shortMonth = future.toLocaleString('en-US', { month: 'short' });
      const longMonth = future.toLocaleString('en-US', { month: 'long' });
      const year = future.getFullYear();

      const expectedValue = `${shortMonth} ${day}, ${year}`;

      let calendarInfo = await this.page.locator('nb-calendar-view-mode').textContent();
      const  holdCalendarMonthAndYear= `${longMonth} ${year}`;
      while (!calendarInfo?.includes(holdCalendarMonthAndYear)) {
        await this.page.locator('nb-calendar-pageable-navigation [data-name="chevron-right"]').click();
        calendarInfo = await this.page.locator('nb-calendar-view-mode').textContent();
      }


      await this.page.locator('.day-cell.ng-star-inserted').getByText(day, {exact: true}).click();

      return expectedValue;
    }
}
