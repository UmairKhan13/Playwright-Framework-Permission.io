const { PlaywrightCore } = require('../../module-imports/helperFunctions.import')
import { Locator, Page } from '@playwright/test';
import Locators from './login.locator.json'
require('dotenv').config()

exports.LoginPage = class LoginPage {
    page: Page;
    BaseUrl: string;
    username: any;
    password: any;
    emailToLock: any;
    wrongPassword: any;
    navigateLoginBtn: Locator;
    userNameOnProfile: Locator;
    invalidCredsPopUp: Locator;
    lockError: Locator;
    acceptButton: Locator;
    constructor(page) {
      this.intializePage(page)
    }
    intializePage(page)
    {
      this.page = page;
      this.BaseUrl = "./"
      this.navigateLoginBtn = this.page.locator(Locators.loginNavigateBtn)
      this.userNameOnProfile = this.page.locator(Locators.userNameAfterLogin)
      this.invalidCredsPopUp = this.page.locator(Locators.invalidCredsPopUp)
      this.acceptButton = this.page.locator(Locators.acceptButton)
      this.lockError = this.page.locator(Locators.lockError);
      this.username = process.env.EMAIL
      this.emailToLock = process.env.EMAIL2
      this.password = process.env.PASSWORD
      this.wrongPassword = process.env.WRONG_PASSWORD
    }
    async navigateToLoginPage() {
        await PlaywrightCore.goTo(this.page,  this.BaseUrl, { timeout: 0 })
      }
    async clickLoginBtnToNavigate(){
        await PlaywrightCore.click(this.navigateLoginBtn)
        await this.page.waitForTimeout(2000)
        if(await this.acceptButton.isVisible()){
          await PlaywrightCore.click(this.acceptButton)
        }
    }
    async enterCredentialsAndClickOnLoginBtn(){
        await PlaywrightCore.fill(this.page, Locators.emailTextBox, this.username)
        await PlaywrightCore.fill(this.page, Locators.passwordTextBox, this.password)
        await PlaywrightCore.click(this.page, Locators.loginBtn)
        await this.page.waitForTimeout(2000)
    }
    async enterWrongCredentialsAndClickOnLoginBtn(){
        await PlaywrightCore.fill(this.page, Locators.emailTextBox, this.username)
        await PlaywrightCore.fill(this.page, Locators.passwordTextBox, this.wrongPassword)
        await PlaywrightCore.click(this.page, Locators.loginBtn)
        await this.page.waitForTimeout(1000)
        
    }
    async enterWrongCredentialsToLockAccount(){
        await PlaywrightCore.fill(this.page, Locators.emailTextBox, this.emailToLock)
        await PlaywrightCore.fill(this.page, Locators.passwordTextBox, this.wrongPassword)
        await PlaywrightCore.click(this.page, Locators.loginBtn)
        await this.page.waitForTimeout(2000)
    }

}