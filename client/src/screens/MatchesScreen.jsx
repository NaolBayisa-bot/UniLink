import React, { useMemo, useState } from 'react';
import { Avatar } from '../components/ui/Avatar.jsx';
import { getMatchContactState, getMatchSubtitle } from '../data/uiOptions.js';
import { haptic } from '../lib/telegram.js';

export function MatchesScreen({ matches, onSelectMatch, onGoToDiscover }) {
  const [sortMode, setSortMode] = useState('recent');
  const [heartBounce, setHeartBounce] = useState(false);

  const sortedMatches = useMemo(() => {
    const copy = [...matches];
    if (sortMode === 'action') {
      const rank = (m) => {
        const s = getMatchContactState(m);
        if (s === 'new') return 0;
        if (s === 'your_turn') return 1;
        if (s === 'waiting') return 2;
        if (s === 'locked') return 3;
        return 4;
      };
      return copy.sort((a, b) => rank(a) - rank(b) || b.matchedTimestamp - a.matchedTimestamp);
    }
    return copy.sort((a, b) => b.matchedTimestamp - a.matchedTimestamp);
  }, [matches, sortMode]);

  if (matches.length === 0) {
    return (
      <div className="flex flex-col w-full">
        {/* Top Section */}
        <div className="flex items-center justify-between w-full mb-space-lg">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <h1 className="font-headline-md text-headline-md text-on-surface">Matches</h1>
              <span aria-hidden="true" className="text-[20px] select-none">
                💜
              </span>
            </div>
            <p className="font-subhead-sm text-subhead-sm text-on-surface-variant">
              0 campus connections
            </p>
          </div>
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-variant shadow-sm">
            <span className="material-symbols-outlined text-[16px] text-primary material-symbols-filled">
              location_on
            </span>
            <span className="font-label-md text-label-md text-primary">North Quad</span>
          </div>
        </div>

        {/* Empty State Card */}
        <div className="relative w-full rounded-lg bg-surface-container-lowest p-space-lg shadow-[0_8px_24px_rgba(139,124,246,0.12)] flex flex-col items-center text-center overflow-hidden my-auto">
          <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-surface-variant/80 blur-2xl pointer-events-none" />

          <div className="relative mt-space-sm mb-space-md flex items-center justify-center">
            <div className="absolute w-44 h-44 rounded-full bg-gradient-to-br from-surface-container-high/60 via-secondary-container/20 to-transparent blur-md" />
            <button
              type="button"
              aria-label="Nuzzling hearts illustration"
              onClick={() => {
                haptic('light');
                setHeartBounce(true);
                setTimeout(() => setHeartBounce(false), 300);
              }}
              className={`relative z-10 transition-transform duration-300 cursor-pointer select-none ${
                heartBounce ? 'scale-110' : 'hover:scale-105 active:scale-95'
              }`}
            >
              <img
                alt="Two adorable cartoon hearts nuzzling together"
                className="w-40 h-40 object-contain drop-shadow-sm"
                src="/assets/aistudio/screen_5254ed93.png"
              />
            </button>
            <span className="absolute top-2 right-2 text-primary font-headline-sm animate-pulse select-none">
              ✨
            </span>
            <span className="absolute bottom-4 left-3 text-secondary text-xs select-none">✦</span>
          </div>

          <h2 className="font-headline-md text-headline-md text-on-surface mb-space-xs tracking-tight">
            No matches yet
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-[270px] mb-space-xl leading-relaxed">
            Like a few people on Discover. When it’s mutual, you’ll see them here. 💜
          </p>

          <button
            type="button"
            onClick={() => {
              haptic('light');
              onGoToDiscover();
            }}
            className="w-full max-w-[290px] h-[52px] rounded-full bg-primary hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-on-primary font-subhead-lg text-subhead-lg shadow-[0_4px_14px_rgba(139,124,246,0.35)] cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px] material-symbols-filled">
              explore
            </span>
            <span>Go to Discover</span>
          </button>

          <div className="w-full mt-space-xl p-space-md rounded-DEFAULT bg-surface-container-low flex items-start gap-3 text-left">
            <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0 text-primary">
              <span className="material-symbols-outlined text-[18px]">lightbulb</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-md text-label-md text-on-surface font-bold">
                Campus Match Tip
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant leading-snug">
                Students who share their department &amp; study spot get 2× faster mutual spark
                connects!
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full">
      {/* Page Header */}
      <div className="flex items-center justify-between pt-space-xs pb-space-md">
        <div className="flex items-baseline gap-space-xs">
          <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            Matches 💜
          </h1>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-primary">
          <span className="w-2 h-2 rounded-full bg-tertiary-container animate-pulse" />
          <span className="font-label-sm text-label-sm tracking-wide uppercase font-bold text-on-surface-variant">
            North Quad
          </span>
        </div>
      </div>

      {/* Matches Sub-bar / Filter Pill */}
      <div className="flex items-center justify-between px-space-xs pb-space-sm">
        <span className="font-subhead-sm text-subhead-sm text-on-surface-variant">
          {matches.length} campus {matches.length === 1 ? 'connection' : 'connections'}
        </span>
        <button
          type="button"
          onClick={() => {
            haptic('light');
            setSortMode((prev) => (prev === 'recent' ? 'action' : 'recent'));
          }}
          className="inline-flex items-center gap-1 text-primary font-subhead-sm text-subhead-sm cursor-pointer active:opacity-75 transition-opacity"
        >
          <span className="material-symbols-outlined text-[16px]">swap_vert</span>
          <span>{sortMode === 'recent' ? 'Recent' : 'Priority'}</span>
        </button>
      </div>

      {/* Vertical Match Cards List */}
      <div className="flex flex-col gap-3 w-full">
        {sortedMatches.map((match) => {
          const state = getMatchContactState(match);
          const subtitle = getMatchSubtitle(match);
          const isNewUnread = state === 'new';

          return (
            <button
              key={match.id}
              type="button"
              onClick={() => {
                haptic('light');
                onSelectMatch(match.id);
              }}
              className="relative flex items-center justify-between w-full h-[80px] px-3.5 bg-surface-container-lowest rounded-[22px] shadow-[0_8px_24px_rgba(139,124,246,0.10)] overflow-hidden transition-all duration-200 active:scale-[0.99] cursor-pointer text-left"
            >
              {isNewUnread && (
                <div className="absolute left-0 top-3 bottom-3 w-1.5 bg-primary rounded-r-full" />
              )}

              <div className={`flex items-center gap-3 min-w-0 ${isNewUnread ? 'pl-1.5' : ''}`}>
                <Avatar
                  emoji={match.emoji}
                  gradient={match.avatarGradient}
                  size="md"
                  unread={isNewUnread}
                  label={match.nickname}
                />
                <div className="flex flex-col min-w-0 justify-center">
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-headline-sm text-[17px] leading-[22px] font-extrabold text-on-surface truncate">
                      {match.nickname}
                    </h2>
                    {isNewUnread && (
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    )}
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant truncate">
                    {subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {state === 'new' && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-variant text-primary font-label-md text-label-md">
                    New
                  </span>
                )}
                {state === 'waiting' && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-md text-label-md">
                    Waiting for them
                  </span>
                )}
                {state === 'your_turn' && (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-container font-label-md text-label-md">
                    Your turn
                  </span>
                )}
                {(state === 'unlocked' || state === 'no_username') && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-md text-label-md">
                    <span>Contact shared</span>
                    <span className="leading-none text-[12px]">🔓</span>
                  </span>
                )}
                <span className="material-symbols-outlined text-outline-variant text-[20px]">
                  chevron_right
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mutual Privacy Lock Card */}
      <div className="mt-space-lg flex items-center gap-3.5 p-3.5 rounded-[20px] bg-surface-container-low shadow-[0_4px_16px_rgba(139,124,246,0.04)]">
        <div className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary flex-shrink-0 shadow-sm">
          <span className="material-symbols-outlined text-[20px]">lock_reset</span>
        </div>
        <div className="flex flex-col min-w-0 pr-1">
          <span className="font-subhead-sm text-subhead-sm font-bold text-on-surface">
            Mutual Privacy Lock
          </span>
          <p className="font-body-md text-[12px] leading-[16px] text-on-surface-variant">
            Contacts stay completely invisible until both campus peers choose to share.
          </p>
        </div>
      </div>
    </div>
  );
}
