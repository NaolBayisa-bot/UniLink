/**
 * Safety endpoints
 * POST /unmatch
 * POST /block
 * POST /report
 */

export function createSafetyEndpoints(client) {
  return {
    async unmatch(matchId) {
      return client.post('/unmatch', { match_id: matchId });
    },

    async blockUser(blockedId) {
      return client.post('/block', { blocked_id: blockedId });
    },

    async reportUser(reportedId, reason) {
      return client.post('/report', { reported_id: reportedId, reason });
    },
  };
}
