/**
 * Browse endpoints
 * GET /browse
 */

export function createBrowseEndpoints(client) {
  return {
    async getBrowse() {
      return client.get('/browse');
    },
  };
}
