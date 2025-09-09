const base = require('@playwright/test');
const { LoginPage } = require('../pages/login/login.page')
const { AIAgentPage } = require('../pages/ai-agent-feature/ai-agent.page')

exports.test = base.test.extend({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    aiAgentPage: async ({ page }, use) => {
        await use(new AIAgentPage(page));
    },
});

exports.expect = base.expect;