import { Locator, Page } from "@playwright/test";

export class ProductPage {
  private readonly page: Page;

  // Locators
  private readonly productHeading: Locator;
  private readonly quantityField: Locator;
  private readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.productHeading = page.locator("#content h1");
    this.quantityField = page.getByRole("textbox", { name: "Qty" });
    this.addToCartButton = page.getByRole("button", { name: "Add to Cart" });
  }

  /** Checks whether product details are displayed */
  async isProductDisplayed(productName: string): Promise<boolean> {
    await this.productHeading.waitFor({ state: "visible" });
    return (await this.productHeading.innerText()).trim() === productName;
  }

  /** Sets the product quantity */
  async setQuantity(quantity: string): Promise<void> {
    await this.quantityField.fill(quantity);
  }

  /** Adds the product to the cart */
  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  /** Gets the product-added confirmation */
  async getSuccessMessage(): Promise<string> {
    return await this.page.locator(".alert-success").innerText();
  }

  /** Opens the shopping cart */
  async openCart(): Promise<void> {
    await this.page.locator("#top-links a[href*='checkout/cart']").click();
  }
}
