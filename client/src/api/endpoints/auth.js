/**
 * Auth endpoints
 * POST /auth/telegram
 */

export function createAuthEndpoints(client) {
  return {
    /**
     * Exchange Telegram WebApp initData for a session token.
     * @param {string} initData - Raw initData string from Telegram.WebApp.initData
     */
    async loginWithTelegram(initData) {
      return client.post('/auth/telegram', { init_data: initData });
    },

    /** Sign into one of the fixed local development accounts. */
    async loginWithDevelopmentAccount(account) {
      return client.post('/auth/dev', { account });
    },
  };
}
