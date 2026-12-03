/**
 * Aggregate endpoint factory. Builds endpoint methods around the API client.
 */
import { createAuthEndpoints } from './auth.js';
import { createBrowseEndpoints } from './browse.js';
import { createLikesEndpoints } from './likes.js';
import { createMatchesEndpoints } from './matches.js';
import { createProfileEndpoints } from './profile.js';
import { createSafetyEndpoints } from './safety.js';

export function createEndpoints(client) {
  return {
    auth: createAuthEndpoints(client),
    profile: createProfileEndpoints(client),
    browse: createBrowseEndpoints(client),
    likes: createLikesEndpoints(client),
    matches: createMatchesEndpoints(client),
    safety: createSafetyEndpoints(client),
  };
}
