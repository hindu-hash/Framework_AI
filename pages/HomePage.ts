import { Locator, Page } from "@playwright/test";

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly accountMenu: Locator;
  private readonly searchField: Locator;
  private readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.accountMenu = page.locator("#top-links a.dropdown-toggle[href*='account/account']").first();
    this.searchField = page.getByPlaceholder("Search");
    this.searchButton = page.locator("#search button");
  }

  /** Opens the account dropdown */
  async openAccountMenu(): Promise<void> {
    await this.accountMenu.click();
  }

  /** Opens the login page */
  async openLoginPage(): Promise<void> {
    await this.openAccountMenu();
    await this.page.getByRole("link", { name: "Login", exact: true }).first().click();
  }

  /** Opens the registration page */
  async openRegistrationPage(): Promise<void> {
    await this.openAccountMenu();
    await this.page.getByRole("link", { name: "Register", exact: true }).first().click();
  }

  /** Searches for a product */
  async searchForProduct(productName: string): Promise<void> {
    await this.searchField.fill(productName);
    await this.searchButton.click();
  }

  /** Checks whether the homepage is displayed */
  async isHomePageDisplayed(): Promise<boolean> {
    return await this.page.getByRole("heading", { name: "Featured" }).isVisible();
  }
}
