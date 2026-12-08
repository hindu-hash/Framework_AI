import { Locator, Page } from "@playwright/test";

export class AccountCreatedPage {
  private readonly heading: Locator;

  constructor(page: Page) {
    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: "Your Account Has Been Created!", level: 1 });
  }

  /** Checks whether account creation succeeded */
  async isAccountCreated(): Promise<boolean> {
    return await this.heading.isVisible();
  }
}
