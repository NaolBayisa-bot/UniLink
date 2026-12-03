import React, { useRef, useState } from 'react';
import { Avatar } from '../components/ui/Avatar.jsx';
import { haptic } from '../lib/telegram.js';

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

  if (!hasAvailable) {
    return (
      <div className="flex flex-col w-full">
        {/* Discover Section Header */}
        <div className="flex items-start justify-between w-full pt-1 pb-4">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <h1 className="font-headline-lg text-headline-lg text-on-surface">Discover</h1>
              <span className="text-[22px] leading-none select-none">👀</span>
            </div>
            <p className="font-subhead-sm text-subhead-sm text-on-surface-variant mt-0.5">
              People who might be your type
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed shadow-sm">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
            <span className="font-label-sm text-label-sm uppercase tracking-wider">
              Campus Active
            </span>
          </div>
        </div>

        {/* Empty State Canvas */}
        <div className="relative flex flex-col items-center justify-center w-full min-h-[500px] px-2 py-6 my-auto text-center overflow-hidden">
          <div className="absolute -top-6 -left-6 w-36 h-36 bg-surface-container-high rounded-full blur-2xl opacity-60 pointer-events-none" />
          <div className="absolute -bottom-8 -right-8 w-44 h-44 bg-secondary-container/40 rounded-full blur-2xl opacity-60 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-fixed/30 rounded-full blur-3xl pointer-events-none" />

          <span
            className="absolute top-10 right-12 text-secondary text-sm animate-bounce opacity-70 select-none"
            style={{ animationDuration: '3s' }}
          >
            ✦
          </span>
          <span
            className="absolute bottom-16 left-10 text-primary-container text-xs animate-bounce opacity-60 select-none"
            style={{ animationDuration: '2.4s', animationDelay: '0.5s' }}
          >
            ✧
          </span>
          <span className="absolute top-28 left-6 text-tertiary-fixed-dim text-base animate-pulse opacity-80 select-none">
            ✨
          </span>
          <span
            className="absolute bottom-28 right-8 text-secondary-fixed-dim text-lg animate-pulse opacity-75 select-none"
            style={{ animationDelay: '1s' }}
          >
            🌸
          </span>

          <div className="relative z-10 flex flex-col items-center max-w-[320px] mx-auto">
            <div className="relative mb-5 flex items-center justify-center">
              <div className="absolute w-36 h-36 rounded-full bg-surface-container-lowest shadow-[0_8px_32px_rgba(139,124,246,0.18)]" />
              <img
                alt="Sleepy lavender cloud"
                className="relative z-10 w-44 h-auto mx-auto drop-shadow-sm transition-transform duration-300 hover:scale-105 select-none"
                src="/assets/aistudio/screen_a1f02202.png"
              />
            </div>

            <h2 className="font-headline-md text-headline-md text-on-surface tracking-tight">
              You&apos;ve seen everyone for now ☁️
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-[270px] mt-2 leading-relaxed">
              New people join all the time. Check back soon!
            </p>

            <div className="mt-7 w-full flex flex-col items-center">
              <button
                type="button"
                disabled={isRefreshing}
                onClick={() => {
                  haptic('light');
                  onRefresh?.();
                }}
                className="inline-flex items-center justify-center gap-2 px-8 h-[52px] rounded-full bg-surface-container-highest text-primary font-subhead-lg text-subhead-lg shadow-[0_4px_16px_rgba(89,73,192,0.10)] active:scale-95 transition-all duration-150 cursor-pointer disabled:opacity-75"
              >
                <span
                  className={`material-symbols-outlined text-[20px] transition-transform duration-500 ${
                    isRefreshing ? 'animate-spin' : ''
                  }`}
                >
                  refresh
                </span>
                <span>{isRefreshing ? 'Refreshing...' : 'Refresh'}</span>
              </button>

              <div className="mt-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant">
                <span className="material-symbols-outlined text-[15px] text-primary">
                  notifications_active
                </span>
                <span className="font-label-sm text-label-sm">
                  We&apos;ll ping you when new classmates arrive
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
