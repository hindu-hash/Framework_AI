# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\tutorialsninja-web.spec.ts >> End-to-end shopping flow @master @sanity @regression @end-to-end @web
- Location: tests\web\tutorialsninja-web.spec.ts:173:1

# Error details

```
Error: locator.isVisible: Error: strict mode violation: getByText('$602.00') resolved to 6 elements:
    1) <span id="cart-total">1 item(s) - $602.00</span> aka getByRole('button', { name: ' 1 item(s) - $' })
    2) <td class="text-right">$602.00</td> aka getByText('$').nth(3)
    3) <td class="text-right">$602.00</td> aka getByText('$602.00').nth(2)
    4) <td class="text-right">$602.00</td> aka getByRole('cell', { name: '$' }).first()
    5) <td class="text-right">$602.00</td> aka getByRole('cell', { name: '$' }).nth(1)
    6) <td class="text-right">$602.00</td> aka getByRole('cell', { name: '$' }).nth(5)

Call log:
    - checking visibility of getByText('$602.00')

```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | 
  3  | export class CartPage {
  4  |   private readonly page: Page;
  5  | 
  6  |   // Locators
  7  |   private readonly cartHeading: Locator;
  8  |   private readonly cartTable: Locator;
  9  | 
  10 |   constructor(page: Page) {
  11 |     this.page = page;
  12 | 
  13 |     // Initialize locators with CSS selectors
  14 |     this.cartHeading = page.getByRole("heading", { name: "Shopping Cart", level: 1 });
  15 |     this.cartTable = page.locator("form table");
  16 |   }
  17 | 
  18 |   /** Checks whether the shopping cart is displayed */
  19 |   async isCartPageDisplayed(): Promise<boolean> {
  20 |     return await this.cartHeading.isVisible();
  21 |   }
  22 | 
  23 |   /** Checks whether a product is present in the cart */
  24 |   async isProductPresent(productName: string): Promise<boolean> {
  25 |     return await this.cartTable.getByText(productName, { exact: true }).isVisible();
  26 |   }
  27 | 
  28 |   /** Gets the quantity for the carted product */
  29 |   async getQuantity(): Promise<string> {
  30 |     return await this.cartTable.locator("input[name^='quantity']").inputValue();
  31 |   }
  32 | 
  33 |   /** Checks whether a text is present in the cart */
  34 |   async containsText(text: string): Promise<boolean> {
> 35 |     return await this.page.getByText(text, { exact: false }).isVisible();
     |                                                              ^ Error: locator.isVisible: Error: strict mode violation: getByText('$602.00') resolved to 6 elements:
  36 |   }
  37 | }
  38 | 
```