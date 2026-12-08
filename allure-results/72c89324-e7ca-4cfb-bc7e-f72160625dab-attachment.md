# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\tutorialsninja-web.spec.ts >> End-to-end shopping flow @master @sanity @regression @end-to-end @web
- Location: tests\web\tutorialsninja-web.spec.ts:173:1

# Error details

```
Error: locator.fill: Error: strict mode violation: getByPlaceholder('Password') resolved to 2 elements:
    1) <input value="" type="password" name="password" id="input-password" class="form-control" placeholder="Password"/> aka getByRole('textbox', { name: '* Password', exact: true })
    2) <input value="" name="confirm" type="password" id="input-confirm" class="form-control" placeholder="Password Confirm"/> aka getByRole('textbox', { name: '* Password Confirm' })

Call log:
  - waiting for getByPlaceholder('Password')

```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | 
  3  | export interface RegistrationData {
  4  |   firstName: string;
  5  |   lastName: string;
  6  |   email: string;
  7  |   telephone: string;
  8  |   password: string;
  9  | }
  10 | 
  11 | export class RegisterPage {
  12 |   private readonly page: Page;
  13 | 
  14 |   // Locators
  15 |   private readonly firstNameField: Locator;
  16 |   private readonly lastNameField: Locator;
  17 |   private readonly emailField: Locator;
  18 |   private readonly telephoneField: Locator;
  19 |   private readonly passwordField: Locator;
  20 |   private readonly confirmPasswordField: Locator;
  21 |   private readonly privacyPolicy: Locator;
  22 |   private readonly continueButton: Locator;
  23 | 
  24 |   constructor(page: Page) {
  25 |     this.page = page;
  26 | 
  27 |     // Initialize locators with CSS selectors
  28 |     this.firstNameField = page.getByPlaceholder("First Name");
  29 |     this.lastNameField = page.getByPlaceholder("Last Name");
  30 |     this.emailField = page.getByPlaceholder("E-Mail");
  31 |     this.telephoneField = page.getByPlaceholder("Telephone");
  32 |     this.passwordField = page.getByPlaceholder("Password");
  33 |     this.confirmPasswordField = page.getByPlaceholder("Password Confirm");
  34 |     this.privacyPolicy = page.getByRole("checkbox");
  35 |     this.continueButton = page.getByRole("button", { name: "Continue" });
  36 |   }
  37 | 
  38 |   /** Checks whether the registration page is displayed */
  39 |   async isRegistrationPageDisplayed(): Promise<boolean> {
  40 |     return await this.page.getByRole("heading", { name: "Register Account", level: 1 }).isVisible();
  41 |   }
  42 | 
  43 |   /** Completes the customer registration form */
  44 |   async completeRegistration(data: RegistrationData): Promise<void> {
  45 |     await this.firstNameField.fill(data.firstName);
  46 |     await this.lastNameField.fill(data.lastName);
  47 |     await this.emailField.fill(data.email);
  48 |     await this.telephoneField.fill(data.telephone);
> 49 |     await this.passwordField.fill(data.password);
     |                              ^ Error: locator.fill: Error: strict mode violation: getByPlaceholder('Password') resolved to 2 elements:
  50 |     await this.confirmPasswordField.fill(data.password);
  51 |     await this.privacyPolicy.check();
  52 |     await this.continueButton.click();
  53 |   }
  54 | }
  55 | 
```