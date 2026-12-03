/**
 * Match endpoints
 * GET /matches
 * GET /match/{match_id}/profile
 * POST /match/{match_id}/share-contact
 */

export function createMatchesEndpoints(client) {
  return {
    async getMatches() {
      return client.get('/matches');
    },

    async getMatchProfile(matchId) {
      return client.get(`/match/${encodeURIComponent(matchId)}/profile`);
    },

    async shareContact(matchId) {
      return client.post(`/match/${encodeURIComponent(matchId)}/share-contact`);
    },
  };
}
