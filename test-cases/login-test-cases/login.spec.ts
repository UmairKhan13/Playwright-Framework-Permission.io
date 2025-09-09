const { test, expect } = require('../../module-imports/testFixtures.import')
import loginTestData from "../../test-data/login-test-data/login-test-data.json"

test.describe('Login Module', () => {

    test('Login With Correct Credentials', async ({loginPage}) => {
        await loginPage.navigateToLoginPage()
        await loginPage.clickLoginBtnToNavigate()
        await loginPage.enterCredentialsAndClickOnLoginBtn()
        await expect(loginPage.userNameOnProfile).toHaveText(loginTestData.userNameText)
    });

    test('Login With Incorrect Credentials', async ({loginPage}) => {
        await loginPage.navigateToLoginPage()
        await loginPage.clickLoginBtnToNavigate()
        await loginPage.enterWrongCredentialsAndClickOnLoginBtn()
        await expect(loginPage.invalidCredsPopUp).toHaveText(loginTestData.InvalidCreds)
    });

    test('Account Lockout After Multiple Failed Login Attempts', async ({ loginPage }) => {
    await loginPage.navigateToLoginPage();
    await loginPage.clickLoginBtnToNavigate();
    const maxAttempts = 9; 
    for (let i = 0; i < maxAttempts; i++) {
    await loginPage.enterWrongCredentialsToLockAccount();
    }
    await loginPage.enterWrongCredentialsToLockAccount();
    await expect(loginPage.lockError).toHaveText(loginTestData.lockMsgText)
});

});