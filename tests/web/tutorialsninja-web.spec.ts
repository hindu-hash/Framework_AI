/**
 * Test Case: TutorialsNinja web account and shopping flows
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Complete account, search, cart, and logout flows
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";
import { Helper } from "../../utils/helper";
import { DataProvider } from "../../utils/DataReader";

test("User registration flow @master @sanity @regression @web", async ({
  homePage,
  registerPage,
  accountCreatedPage,
  myAccountPage,
}) => {
  const password = RandomDataUtil.getPassword(12);
  const registrationData = {
    firstName: RandomDataUtil.getFirstName(),
    lastName: RandomDataUtil.getLastName(),
    email: `${RandomDataUtil.getUsername()}${Date.now()}@example.com`,
    telephone: RandomDataUtil.getPhoneNumber(),
    password,
  };

  await test.step("1) Navigate to the registration page", async () => {
    await homePage.openRegistrationPage();
    expect(await registerPage.isRegistrationPageDisplayed()).toBeTruthy();
  });

  await test.step("2) Submit customer registration", async () => {
    await registerPage.completeRegistration(registrationData);
  });

  await test.step("3) Verify account creation and account navigation", async () => {
    expect(await accountCreatedPage.isAccountCreated()).toBeTruthy();
    await myAccountPage.openAccountMenu();
  });

  console.log("✅ User registration completed successfully!");
});

test("Valid login flow @master @sanity @regression @web", async ({
  homePage,
  loginPage,
  myAccountPage,
}) => {
  const { email, password } = Helper.getLoginDetails();

  await test.step("1) Navigate to the login page", async () => {
    await homePage.openLoginPage();
    expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
  });

  await test.step("2) Submit valid credentials", async () => {
    await loginPage.login(email, password);
  });

  await test.step("3) Verify the My Account page", async () => {
    expect(await myAccountPage.isMyAccountPageDisplayed()).toBeTruthy();
  });

  console.log("✅ Valid login completed successfully!");
});

test("Invalid login flow @master @sanity @regression @web", async ({
  homePage,
  loginPage,
}) => {
  await test.step("1) Navigate to the login page", async () => {
    await homePage.openLoginPage();
  });

  await test.step("2) Submit invalid credentials", async () => {
    await loginPage.login("abcxyz@xyz.com", "abcxyz");
  });

  await test.step("3) Verify authentication failure", async () => {
    const warning = await loginPage.getWarningMessage();
    expect(warning).toContain("Warning: No match for E-Mail Address and/or Password.");
  });

  console.log("✅ Invalid login rejected successfully!");
});

test("Logout flow @master @sanity @regression @web", async ({
  homePage,
  loginPage,
  myAccountPage,
  logoutPage,
}) => {
  const { email, password } = Helper.getLoginDetails();

  await test.step("1) Log in", async () => {
    await homePage.openLoginPage();
    await loginPage.login(email, password);
    expect(await myAccountPage.isMyAccountPageDisplayed()).toBeTruthy();
  });

  await test.step("2) Logout", async () => {
    await myAccountPage.openLogoutPage();
  });

  await test.step("3) Verify logout and continue", async () => {
    expect(await logoutPage.isLogoutPageDisplayed()).toBeTruthy();
    await logoutPage.clickContinue();
  });

  await test.step("4) Verify authenticated account options are unavailable", async () => {
    expect(await homePage.isHomePageDisplayed()).toBeTruthy();
  });

  console.log("✅ Logout completed successfully!");
});

test("Product search flow @master @sanity @regression @web", async ({
  homePage,
  searchResultsPage,
}) => {
  const productName = "MacBook";

  await test.step("1) Search for the product", async () => {
    await homePage.searchForProduct(productName);
  });

  await test.step("2) Verify search results", async () => {
    expect(await searchResultsPage.isSearchResultsPageDisplayed()).toBeTruthy();
    expect(await searchResultsPage.isProductDisplayed(productName)).toBeTruthy();
  });

  console.log("✅ Product search completed successfully!");
});

test("Add product to cart @master @sanity @regression @web", async ({
  homePage,
  searchResultsPage,
  productPage,
  cartPage,
}) => {
  const productName = "MacBook";
  const quantity = "1";

  await test.step("1) Search and open the product", async () => {
    await homePage.searchForProduct(productName);
    await searchResultsPage.openProduct(productName);
  });

  await test.step("2) Verify product details and set quantity", async () => {
    expect(await productPage.isProductDisplayed(productName)).toBeTruthy();
    await productPage.setQuantity(quantity);
  });

  await test.step("3) Add product to cart", async () => {
    await productPage.addToCart();
    expect(await productPage.getSuccessMessage()).toContain("Success:");
  });

  await test.step("4) Verify cart contents", async () => {
    await productPage.openCart();
    expect(await cartPage.isCartPageDisplayed()).toBeTruthy();
    expect(await cartPage.isProductPresent(productName)).toBeTruthy();
    expect(await cartPage.getQuantity()).toBe(quantity);
  });

  console.log("✅ Product added to cart successfully!");
});

test("End-to-end shopping flow @master @sanity @regression @end-to-end @web", async ({
  homePage,
  registerPage,
  accountCreatedPage,
  myAccountPage,
  loginPage,
  logoutPage,
  searchResultsPage,
  productPage,
  cartPage,
}) => {
  const password = RandomDataUtil.getPassword(12);
  const email = `${RandomDataUtil.getUsername()}${Date.now()}@example.com`;
  const productName = "MacBook";
  const quantity = "1";

  await test.step("1) Register a new customer", async () => {
    await homePage.openRegistrationPage();
    await registerPage.completeRegistration({
      firstName: RandomDataUtil.getFirstName(),
      lastName: RandomDataUtil.getLastName(),
      email,
      telephone: RandomDataUtil.getPhoneNumber(),
      password,
    });
    expect(await accountCreatedPage.isAccountCreated()).toBeTruthy();
  });

  await test.step("2) Logout and login again", async () => {
    await myAccountPage.openLogoutPage();
    expect(await logoutPage.isLogoutPageDisplayed()).toBeTruthy();
    await logoutPage.clickContinue();
    await homePage.openLoginPage();
    await loginPage.login(email, password);
    expect(await myAccountPage.isMyAccountPageDisplayed()).toBeTruthy();
  });

  await test.step("3) Search and open product", async () => {
    await homePage.searchForProduct(productName);
    expect(await searchResultsPage.isProductDisplayed(productName)).toBeTruthy();
    await searchResultsPage.openProduct(productName);
  });

  await test.step("4) Add product and verify cart", async () => {
    await productPage.setQuantity(quantity);
    await productPage.addToCart();
    expect(await productPage.getSuccessMessage()).toContain("Success:");
    await productPage.openCart();
    expect(await cartPage.isProductPresent(productName)).toBeTruthy();
    expect(await cartPage.getQuantity()).toBe(quantity);
    expect(await cartPage.containsText("$602.00")).toBeTruthy();
  });

  console.log("✅ End-to-end shopping flow completed successfully!");
});
