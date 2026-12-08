import { Locator, Page } from "@playwright/test";

export class LogoutPage {
  private readonly page: Page;

  // Locators
  private readonly logoutHeading: Locator;
  private readonly continueLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.logoutHeading = page.getByRole("heading", { name: "Account Logout", level: 1 });
    this.continueLink = page.getByRole("link", { name: "Continue", exact: true });
  }

  /** Checks whether the logout confirmation is displayed */
  async isLogoutPageDisplayed(): Promise<boolean> {
    return await this.logoutHeading.isVisible();
  }

  /** Continues to the homepage */
  async clickContinue(): Promise<void> {
    await this.continueLink.click();
  }
}
