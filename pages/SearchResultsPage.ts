import { Locator, Page } from "@playwright/test";

export class SearchResultsPage {
  private readonly page: Page;

  // Locators
  private readonly pageHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.pageHeading = page.getByRole("heading", { name: "Products meeting the search criteria", level: 2 });
  }

  /** Checks whether search results are displayed */
  async isSearchResultsPageDisplayed(): Promise<boolean> {
    return await this.pageHeading.isVisible();
  }

  /** Checks whether a product appears in the search results */
  async isProductDisplayed(productName: string): Promise<boolean> {
    return await this.page
      .locator(".product-layout")
      .filter({ has: this.page.getByRole("heading", { name: productName, level: 4, exact: true }) })
      .isVisible();
  }

  /** Opens a product from the search results */
  async openProduct(productName: string): Promise<void> {
    await this.page
      .locator(".product-layout")
      .filter({ has: this.page.getByRole("heading", { name: productName, level: 4, exact: true }) })
      .getByRole("link", { name: productName, exact: true })
      .first()
      .click();
  }
}
