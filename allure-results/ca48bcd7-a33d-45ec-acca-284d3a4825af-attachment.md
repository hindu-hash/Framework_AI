# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\tutorialsninja-web.spec.ts >> Logout flow @master @sanity @regression @web
- Location: tests\web\tutorialsninja-web.spec.ts:91:1

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Logout', exact: true }) resolved to 2 elements:
    1) <a href="https://tutorialsninja.com/demo/index.php?route=account/logout">Logout</a> aka locator('#top-links').getByRole('link', { name: 'Logout' })
    2) <a class="list-group-item" href="https://tutorialsninja.com/demo/index.php?route=account/logout">Logout</a> aka locator('#column-right').getByRole('link', { name: 'Logout' })

Call log:
  - waiting for getByRole('link', { name: 'Logout', exact: true })

```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | 
  3  | export class MyAccountPage {
  4  |   private readonly page: Page;
  5  | 
  6  |   // Locators
  7  |   private readonly accountHeading: Locator;
  8  | 
  9  |   constructor(page: Page) {
  10 |     this.page = page;
  11 | 
  12 |     // Initialize locators with CSS selectors
  13 |     this.accountHeading = page.getByRole("heading", { name: "My Account", level: 2 });
  14 |   }
  15 | 
  16 |   /** Checks whether the My Account page is displayed */
  17 |   async isMyAccountPageDisplayed(): Promise<boolean> {
  18 |     return await this.accountHeading.isVisible();
  19 |   }
  20 | 
  21 |   /** Opens the account menu */
  22 |   async openAccountMenu(): Promise<void> {
  23 |     await this.page.locator("#top-links a.dropdown-toggle[href*='account/account']").first().click();
  24 |   }
  25 | 
  26 |   /** Opens the logout option */
  27 |   async openLogoutPage(): Promise<void> {
  28 |     await this.openAccountMenu();
> 29 |     await this.page.getByRole("link", { name: "Logout", exact: true }).click();
     |                                                                        ^ Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Logout', exact: true }) resolved to 2 elements:
  30 |   }
  31 | }
  32 | 
```