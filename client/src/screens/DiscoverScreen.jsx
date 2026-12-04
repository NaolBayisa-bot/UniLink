import React, { useRef, useState } from 'react';
import { Avatar } from '../components/ui/Avatar.jsx';
import { haptic } from '../lib/telegram.js';
import { DiscoverEmptyState } from './discover/DiscoverEmptyState.jsx';

export function DiscoverScreen({
  candidates,
  isRefreshing,
  onLikeCandidate,
  onRefresh,
}) {
  const [pullOffset, setPullOffset] = useState(0);
  const [likedIdsAnimation, setLikedIdsAnimation] = useState({});
  const startYRef = useRef(null);

  const hasAvailable = candidates.length > 0;
  const unlikedCount = candidates.filter((c) => !c.liked).length;

  const handleTouchStart = (e) => {
    if (window.scrollY <= 4 && e.touches?.[0]) {
      startYRef.current = e.touches[0].clientY;
    }
  };

  const handleTouchMove = (e) => {
    if (startYRef.current === null || !e.touches?.[0]) return;
    const delta = e.touches[0].clientY - startYRef.current;
    if (delta > 0) {
      setPullOffset(Math.min(delta * 0.45, 56));
    }
  };

  const handleTouchEnd = () => {
    if (pullOffset > 40) {
      haptic('light');
      onRefresh?.();
    }
    setPullOffset(0);
    startYRef.current = null;
  };

  const handleLikeClick = (candidate) => {
    if (candidate.liked) return;
    haptic('medium');
    setLikedIdsAnimation((prev) => ({ ...prev, [candidate.id]: true }));
    setTimeout(() => {
      setLikedIdsAnimation((prev) => ({ ...prev, [candidate.id]: false }));
    }, 280);
    onLikeCandidate(candidate);
  };
if (!hasAvailable) return <DiscoverEmptyState isRefreshing={isRefreshing} onRefresh={onRefresh} />;

  return (
    <div
      className="flex flex-col w-full"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Page Header */}
      <div className="flex flex-col gap-1 pb-4 pt-2">
        <div className="flex items-center justify-between">
          <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight flex items-center gap-1.5">
            Discover <span className="text-2xl select-none">👀</span>
          </h1>
          <div className="flex items-center gap-1.5 bg-surface-container-high px-3 py-1 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#7DD3B0] animate-pulse" />
            <span className="font-label-sm text-label-sm text-primary tracking-wide uppercase">
              Campus Active
            </span>
          </div>
        </div>
        <p className="font-subhead-sm text-subhead-sm text-on-surface-variant">
          People who might be your type
        </p>
      </div>

      {/* Pull to Refresh Interactive Hint */}
      <button
        type="button"
        onClick={() => {
          haptic('light');
          onRefresh?.();
        }}
        style={{ transform: `translateY(${pullOffset * 0.35}px)` }}
        className="flex items-center justify-center gap-1.5 py-1 mb-2 select-none opacity-75 hover:opacity-100 transition-all cursor-pointer"
      >
        <span
          className={`material-symbols-outlined text-[15px] text-on-surface-variant ${
            isRefreshing ? 'animate-spin' : ''
          }`}
        >
          {isRefreshing ? 'sync' : 'arrow_downward'}
        </span>
        <span className="font-label-md text-label-md text-on-surface-variant font-medium">
          {isRefreshing ? 'Refreshing campus feed...' : 'Pull to refresh'}
        </span>
      </button>

      {/* Discovery List */}
      <div className="flex flex-col gap-3 w-full">
        {candidates.map((candidate) => {
          const isPopping = Boolean(likedIdsAnimation[candidate.id]);
          return (
            <div
              key={candidate.id}
              className={`group relative flex items-center justify-between px-4 h-[72px] rounded-[24px] transition-all duration-200 ${
                candidate.liked
                  ? 'bg-surface-container-lowest/80 shadow-[0_4px_16px_rgba(139,124,246,0.06)] opacity-75'
                  : 'bg-surface-container-lowest shadow-[0_8px_24px_rgba(139,124,246,0.10)] active:scale-[0.99]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Avatar
                  emoji={candidate.emoji}
                  gradient={candidate.avatarGradient}
                  size="sm"
                  online={candidate.online}
                  label={candidate.nickname}
                  className="shadow-inner"
                />
                <div className="flex flex-col justify-center min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-subhead-lg text-subhead-lg text-on-surface font-extrabold truncate">
                      {candidate.nickname}
                    </span>
                    {candidate.isNew && !candidate.liked && (
                      <span className="bg-surface-variant text-primary px-2 py-0.5 rounded-full font-label-sm text-label-sm">
                        New
                      </span>
                    )}
                  </div>
                  <span className="font-label-md text-label-md text-on-surface-variant truncate">
                    {candidate.subtitle}
                  </span>
                </div>
              </div>

              {candidate.liked ? (
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="font-label-sm text-label-sm text-secondary font-bold tracking-tight animate-fade-in">
                    Liked ✨
                  </span>
                  <button
                    type="button"
                    disabled
                    aria-label={`Already liked ${candidate.nickname}`}
                    className={`w-11 h-11 rounded-full flex items-center justify-center bg-secondary text-on-secondary shadow-md shadow-secondary/20 flex-shrink-0 cursor-default transition-transform duration-300 ${
                      isPopping ? 'scale-110' : ''
                    }`}
                  >
                    <span className="material-symbols-outlined text-[22px] material-symbols-filled">
                      favorite
                    </span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  aria-label={`Like ${candidate.nickname}`}
                  onClick={() => handleLikeClick(candidate)}
                  className="w-11 h-11 rounded-full flex items-center justify-center bg-secondary-fixed/30 text-secondary hover:bg-secondary-fixed/50 active:scale-90 transition-all flex-shrink-0 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[22px]">favorite</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Campus Vibe Spark Tip */}
      <div className="mt-4 p-4 rounded-2xl bg-surface-container-low flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center flex-shrink-0 text-primary">
          <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
        </div>
        <div className="flex flex-col min-w-0">
          <p className="font-label-md text-label-md text-on-surface font-bold">Icebreaker Tip</p>
          <p className="font-body-md text-body-md text-on-surface-variant text-xs truncate">
            Matching profiles share your study spot preferences!
          </p>
        </div>
      </div>

      {/* List Footer */}
      <div className="flex flex-col items-center justify-center py-6 select-none">
        <p className="font-subhead-sm text-subhead-sm text-on-surface-variant flex items-center gap-1.5">
          {unlikedCount === 0 ? "You've liked everyone here" : "You're all caught up"}{' '}
          <span className="text-secondary select-none">✨</span>
        </p>
        <span className="font-label-sm text-label-sm text-outline-variant mt-0.5">
          {unlikedCount === 0
            ? 'Pull to refresh for new classmates'
            : 'Check back in a bit for fresh faces'}
        </span>
      </div>
    </div>
  );
}
