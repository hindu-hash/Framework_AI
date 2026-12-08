import { Locator, Page } from "@playwright/test";

export class CartPage {
  private readonly page: Page;

  // Locators
  private readonly cartHeading: Locator;
  private readonly cartTable: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.cartHeading = page.getByRole("heading", { name: "Shopping Cart", level: 1 });
    this.cartTable = page.locator("form table");
  }

  /** Checks whether the shopping cart is displayed */
  async isCartPageDisplayed(): Promise<boolean> {
    return await this.cartHeading.isVisible();
  }

  /** Checks whether a product is present in the cart */
  async isProductPresent(productName: string): Promise<boolean> {
    return await this.cartTable.getByText(productName, { exact: true }).isVisible();
  }

  /** Gets the quantity for the carted product */
  async getQuantity(): Promise<string> {
    return await this.cartTable.locator("input[name^='quantity']").inputValue();
  }

  /** Checks whether a text is present in the cart */
  async containsText(text: string): Promise<boolean> {
    return await this.cartTable.getByText(text, { exact: true }).first().isVisible();
  }
}
