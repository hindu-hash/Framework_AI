# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\tutorialsninja-web.spec.ts >> User registration flow @master @sanity @regression @web
- Location: tests\web\tutorialsninja-web.spec.ts:16:1

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1   | /**
  2   |  * Test Case: TutorialsNinja web account and shopping flows
  3   |  *
  4   |  * Tags: @master @sanity @regression @web
  5   |  *
  6   |  * Steps:
  7   |  * 1) Open the application
  8   |  * 2) Complete account, search, cart, and logout flows
  9   |  */
  10  | 
  11  | import { test, expect } from "../../fixtures/pageFixtures";
  12  | import { RandomDataUtil } from "../../utils/dataGenerator";
  13  | import { Helper } from "../../utils/helper";
  14  | import { DataProvider } from "../../utils/DataReader";
  15  | 
  16  | test("User registration flow @master @sanity @regression @web", async ({
  17  |   homePage,
  18  |   registerPage,
  19  |   accountCreatedPage,
  20  |   myAccountPage,
  21  | }) => {
  22  |   const password = RandomDataUtil.getPassword(12);
  23  |   const registrationData = {
  24  |     firstName: RandomDataUtil.getFirstName(),
  25  |     lastName: RandomDataUtil.getLastName(),
  26  |     email: `${RandomDataUtil.getUsername()}${Date.now()}@example.com`,
  27  |     telephone: RandomDataUtil.getPhoneNumber(),
  28  |     password,
  29  |   };
  30  | 
  31  |   await test.step("1) Navigate to the registration page", async () => {
  32  |     await homePage.openRegistrationPage();
> 33  |     expect(await registerPage.isRegistrationPageDisplayed()).toBeTruthy();
      |                                                              ^ Error: expect(received).toBeTruthy()
  34  |   });
  35  | 
  36  |   await test.step("2) Submit customer registration", async () => {
  37  |     await registerPage.completeRegistration(registrationData);
  38  |   });
  39  | 
  40  |   await test.step("3) Verify account creation and account navigation", async () => {
  41  |     expect(await accountCreatedPage.isAccountCreated()).toBeTruthy();
  42  |     await myAccountPage.openAccountMenu();
  43  |   });
  44  | 
  45  |   console.log("✅ User registration completed successfully!");
  46  | });
  47  | 
  48  | test("Valid login flow @master @sanity @regression @web", async ({
  49  |   homePage,
  50  |   loginPage,
  51  |   myAccountPage,
  52  | }) => {
  53  |   const { email, password } = Helper.getLoginDetails();
  54  | 
  55  |   await test.step("1) Navigate to the login page", async () => {
  56  |     await homePage.openLoginPage();
  57  |     expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
  58  |   });
  59  | 
  60  |   await test.step("2) Submit valid credentials", async () => {
  61  |     await loginPage.login(email, password);
  62  |   });
  63  | 
  64  |   await test.step("3) Verify the My Account page", async () => {
  65  |     expect(await myAccountPage.isMyAccountPageDisplayed()).toBeTruthy();
  66  |   });
  67  | 
  68  |   console.log("✅ Valid login completed successfully!");
  69  | });
  70  | 
  71  | test("Invalid login flow @master @sanity @regression @web", async ({
  72  |   homePage,
  73  |   loginPage,
  74  | }) => {
  75  |   await test.step("1) Navigate to the login page", async () => {
  76  |     await homePage.openLoginPage();
  77  |   });
  78  | 
  79  |   await test.step("2) Submit invalid credentials", async () => {
  80  |     await loginPage.login("abcxyz@xyz.com", "abcxyz");
  81  |   });
  82  | 
  83  |   await test.step("3) Verify authentication failure", async () => {
  84  |     const warning = await loginPage.getWarningMessage();
  85  |     expect(warning).toContain("Warning: No match for E-Mail Address and/or Password.");
  86  |   });
  87  | 
  88  |   console.log("✅ Invalid login rejected successfully!");
  89  | });
  90  | 
  91  | test("Logout flow @master @sanity @regression @web", async ({
  92  |   homePage,
  93  |   loginPage,
  94  |   myAccountPage,
  95  |   logoutPage,
  96  | }) => {
  97  |   const { email, password } = Helper.getLoginDetails();
  98  | 
  99  |   await test.step("1) Log in", async () => {
  100 |     await homePage.openLoginPage();
  101 |     await loginPage.login(email, password);
  102 |     expect(await myAccountPage.isMyAccountPageDisplayed()).toBeTruthy();
  103 |   });
  104 | 
  105 |   await test.step("2) Logout", async () => {
  106 |     await myAccountPage.openLogoutPage();
  107 |   });
  108 | 
  109 |   await test.step("3) Verify logout and continue", async () => {
  110 |     expect(await logoutPage.isLogoutPageDisplayed()).toBeTruthy();
  111 |     await logoutPage.clickContinue();
  112 |   });
  113 | 
  114 |   await test.step("4) Verify authenticated account options are unavailable", async () => {
  115 |     expect(await homePage.isHomePageDisplayed()).toBeTruthy();
  116 |   });
  117 | 
  118 |   console.log("✅ Logout completed successfully!");
  119 | });
  120 | 
  121 | test("Product search flow @master @sanity @regression @web", async ({
  122 |   homePage,
  123 |   searchResultsPage,
  124 | }) => {
  125 |   const productName = "MacBook";
  126 | 
  127 |   await test.step("1) Search for the product", async () => {
  128 |     await homePage.searchForProduct(productName);
  129 |   });
  130 | 
  131 |   await test.step("2) Verify search results", async () => {
  132 |     expect(await searchResultsPage.isSearchResultsPageDisplayed()).toBeTruthy();
  133 |     expect(await searchResultsPage.isProductDisplayed(productName)).toBeTruthy();
```