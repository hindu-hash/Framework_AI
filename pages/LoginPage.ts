import { Locator, Page } from "@playwright/test";

export class LoginPage {
  private readonly page: Page;

  // Locators
  private readonly emailField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.emailField = page.getByRole("textbox", { name: "E-Mail Address" });
    this.passwordField = page.getByRole("textbox", { name: "Password" });
    this.loginButton = page.getByRole("button", { name: "Login", exact: true });
  }

  /** Checks whether the login page is displayed */
  async isLoginPageDisplayed(): Promise<boolean> {
    return await this.page.getByRole("heading", { name: "Returning Customer" }).isVisible();
  }

  /** Logs in with the supplied credentials */
  async login(email: string, password: string): Promise<void> {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
    await this.loginButton.click();
  }

  /** Gets the login warning message */
  async getWarningMessage(): Promise<string> {
    return await this.page.locator(".alert-danger").innerText();
  }
}
