/**
 * Test Case: Data-driven TutorialsNinja login validation
 *
 * Tags: @master @datadriven @regression @web
 */

import path from "path";
import { test, expect } from "../../fixtures/pageFixtures";
import { DataProvider } from "../../utils/DataReader";

type LoginTestData = {
  testName: string;
  email: string;
  password: string;
  expected: "success" | "failure";
};

const dataFile = path.join(process.cwd(), "testdata", "tn_logindata.json");
const loginData = DataProvider.readJson(dataFile) as LoginTestData[];

for (const row of loginData) {
  test(`${row.testName} - ${row.email || "blank email"} / ${row.password || "blank password"} @master @datadriven @regression @web`, async ({
    homePage,
    loginPage,
    myAccountPage,
  }) => {
    await test.step("1) Open the login page", async () => {
      await homePage.openLoginPage();
      expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
    });

    await test.step("2) Submit the external test data", async () => {
      await loginPage.login(row.email, row.password);
    });

    await test.step("3) Validate the expected result", async () => {
      if (row.expected === "success") {
        expect(await myAccountPage.isMyAccountPageDisplayed()).toBeTruthy();
      } else {
        const warning = await loginPage.getWarningMessage();
        expect(warning).toContain("Warning:");
      }
    });

    console.log(`✅ Data-driven login case '${row.testName}' completed successfully!`);
  });
}
