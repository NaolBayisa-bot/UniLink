/**
 * Like endpoint
 * POST /like
 */

export function createLikesEndpoints(client) {
  return {
    /** List people who liked the signed-in user before a mutual match. */
    async getReceivedLikes() {
      return client.get('/likes/received');
    },

    /**
     * Like a user. Returns { matched: boolean, match_id: string | null }.
     */
    async likeUser(toUserId) {
      return client.post('/like', { to_user_id: toUserId });
    },
  };
}
