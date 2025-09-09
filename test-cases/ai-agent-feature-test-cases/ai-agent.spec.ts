const { test, expect } = require('../../module-imports/testFixtures.import')
const { PlaywrightCore, UserFunctions } = require('../../module-imports/helperFunctions.import')
import agentTestData from "../../test-data/ai-agent-test-data/ai-agent-test-data.json"

test.beforeEach(async({loginPage}) => {
    await loginPage.navigateToLoginPage()
    await loginPage.clickLoginBtnToNavigate()
    await loginPage.enterCredentialsAndClickOnLoginBtn()
})

test.describe('AI Agent Feature', () => {

    test('Pre-Chat Validation', async ({aiAgentPage}) => {
        await expect(aiAgentPage.inputChatTextBox).toBeVisible()
        await aiAgentPage.page.waitForTimeout(2000)
        await expect(aiAgentPage.PermissionAiAgentLocator).toHaveText(agentTestData.PermissionAiAgentText)
        await expect(aiAgentPage.hereToHelpTextLocator).toHaveText(agentTestData.hereToHelpText)
    });

    test('Chat Interaction Tests', async ({aiAgentPage}) => {
        await expect(aiAgentPage.inputChatTextBox).toBeVisible()
        await aiAgentPage.page.waitForTimeout(2000)
        await aiAgentPage.inputChatTextBox.fill(agentTestData.messageToSend)
        await aiAgentPage.inputChatTextBox.press('Enter')
        await aiAgentPage.page.waitForTimeout(2000)
        await expect(aiAgentPage.responseTextLocator).toBeVisible()
        await expect(aiAgentPage.oldMsgHistory).toContainText(agentTestData.messageToSend)
        await expect(aiAgentPage.timeStamp).toBeVisible()
    });

});