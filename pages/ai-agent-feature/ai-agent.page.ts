const { PlaywrightCore, UserFunctions } = require('../../module-imports/helperFunctions.import')
import { Locator, Page } from '@playwright/test';
import Locators from './ai-agent.locator.json'
import artWorkTestData from "../../test-data/ai-agent-test-data/ai-agent-test-data.json"

exports.AIAgentPage = class AIAgentPage {

    page: Page;
    inputChatTextBox: Locator;
    whatAreYouMostTextLocator: Locator
    PermissionAiAgentLocator: Locator
    hereToHelpTextLocator: Locator
    responseTextLocator: Locator
    oldMsgHistory: Locator
    timeStamp : Locator

    constructor(page) {
      this.intializePage(page)
    }

    intializePage(page) {
        this.page = page
        this.inputChatTextBox = this.page.locator(Locators.inputChatTextBox);
        this.whatAreYouMostTextLocator = this.page.locator(Locators.whatAreYouMostTextLocator);
        this.PermissionAiAgentLocator = this.page.locator(Locators.PermissionAiAgentLocator);
        this.hereToHelpTextLocator = this.page.locator(Locators.hereToHelpTextLocator);
        this.responseTextLocator = this.page.locator(Locators.responseTextLocator);
        this.oldMsgHistory = this.page.locator(Locators.oldMsgHistory);
        this.timeStamp = this.page.locator(Locators.timeStamp);
    }
}