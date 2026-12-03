/**
 * Like endpoint
 * POST /like
 */

export function createLikesEndpoints(client) {
  return {
    /**
     * Like a user. Returns { matched: boolean, match_id: string | null }.
     */
    async likeUser(toUserId) {
      return client.post('/like', { to_user_id: toUserId });
    },
  };
}
