import { Locator, Page } from "@playwright/test";

export interface RegistrationData {
  firstName: string;
  lastName: string;
  email: string;
  telephone: string;
  password: string;
}

export class RegisterPage {
  private readonly page: Page;

  // Locators
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly emailField: Locator;
  private readonly telephoneField: Locator;
  private readonly passwordField: Locator;
  private readonly confirmPasswordField: Locator;
  private readonly privacyPolicy: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.firstNameField = page.getByPlaceholder("First Name");
    this.lastNameField = page.getByPlaceholder("Last Name");
    this.emailField = page.getByPlaceholder("E-Mail");
    this.telephoneField = page.getByPlaceholder("Telephone");
    this.passwordField = page.getByRole("textbox", { name: "* Password", exact: true });
    this.confirmPasswordField = page.getByRole("textbox", { name: "* Password Confirm", exact: true });
    this.privacyPolicy = page.getByRole("checkbox");
    this.continueButton = page.getByRole("button", { name: "Continue" });
  }

  /** Checks whether the registration page is displayed */
  async isRegistrationPageDisplayed(): Promise<boolean> {
    const heading = this.page.getByRole("heading", { name: "Register Account", level: 1 });
    await heading.waitFor({ state: "visible" });
    return await heading.isVisible();
  }

  /** Completes the customer registration form */
  async completeRegistration(data: RegistrationData): Promise<void> {
    await this.firstNameField.fill(data.firstName);
    await this.lastNameField.fill(data.lastName);
    await this.emailField.fill(data.email);
    await this.telephoneField.fill(data.telephone);
    await this.passwordField.fill(data.password);
    await this.confirmPasswordField.fill(data.password);
    await this.privacyPolicy.check();
    await this.continueButton.click();
  }
}
