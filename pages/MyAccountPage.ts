import { Locator, Page } from "@playwright/test";

export class MyAccountPage {
  private readonly page: Page;

  // Locators
  private readonly accountHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.accountHeading = page.getByRole("heading", { name: "My Account", level: 2 });
  }

  /** Checks whether the My Account page is displayed */
  async isMyAccountPageDisplayed(): Promise<boolean> {
    return await this.accountHeading.isVisible();
  }

  /** Opens the account menu */
  async openAccountMenu(): Promise<void> {
    await this.page.locator("#top-links a.dropdown-toggle[href*='account/account']").first().click();
  }

  /** Opens the logout option */
  async openLogoutPage(): Promise<void> {
    await this.openAccountMenu();
    await this.page.locator("#top-links").getByRole("link", { name: "Logout", exact: true }).click();
  }
}
