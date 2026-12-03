export const DEPARTMENTS = [
  'Computer Science',
  'Medicine',
  'Business',
  'Engineering',
  'Law',
  'Education',
];

export const AVATAR_EMOJIS = ['🥭', '🦋', '🌸', '✨', '🦊', '🦉', '☁️', '☀️'];

export function getMatchContactState(match) {
  if (match.myContactShared && match.theirContactShared) {
    return match.hasPublicUsername ? 'unlocked' : 'no_username';
  }
  if (match.myContactShared && !match.theirContactShared) {
    return 'waiting';
  }
  if (!match.myContactShared && match.theirContactShared) {
    return 'your_turn';
  }
  return match.unread ? 'new' : 'locked';
}

export function getMatchSubtitle(match) {
  const state = getMatchContactState(match);
  if (state === 'waiting') return 'You shared your contact';
  if (state === 'your_turn') return 'They shared theirs';
  return match.matchedLabel || 'Matched recently';
}
