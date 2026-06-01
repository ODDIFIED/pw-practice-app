import { test as base, expect as baseExpect } from "@playwright/test";
import { PageManager } from "../pages/page-manager";

export type TestFixtures = {
  pageManager: PageManager;
};

export const test = base.extend<TestFixtures>({
  pageManager: async ({ page }, use) => {
    const pm = new PageManager(page);
    await use(pm);
  },
});

export { baseExpect as expect };
