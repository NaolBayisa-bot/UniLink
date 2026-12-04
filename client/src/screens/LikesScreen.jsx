import React from 'react';
import { Avatar } from '../components/ui/Avatar.jsx';
import { haptic } from '../lib/telegram.js';

export function LikesScreen({
  likes,
  isLoading,
  likingUserId,
  onLikeBack,
  onRefresh,
}) {
  return (
    <div className="flex flex-col w-full">
      <div className="flex items-start justify-between w-full pt-1 pb-4">
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <h1 className="font-headline-lg text-headline-lg text-on-surface">Likes</h1>
            <span aria-hidden="true" className="text-[22px]">💜</span>
          </div>
          <p className="font-subhead-sm text-subhead-sm text-on-surface-variant mt-0.5">
            {likes.length === 0
              ? 'People who liked your profile'
              : `${likes.length} ${likes.length === 1 ? 'person likes' : 'people like'} you`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            haptic('light');
            onRefresh?.();
          }}
          disabled={isLoading}
          aria-label="Refresh likes"
          className="w-10 h-10 rounded-full bg-surface-container-low text-primary flex items-center justify-center disabled:opacity-60"
        >
          <span className={`material-symbols-outlined ${isLoading ? 'animate-spin' : ''}`}>
            refresh
          </span>
        </button>
      </div>

      {likes.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center min-h-[360px] px-6 py-10 rounded-[28px] bg-surface-container-lowest shadow-[0_8px_24px_rgba(139,124,246,0.08)]">
          <div className="w-20 h-20 rounded-full bg-secondary-fixed/40 flex items-center justify-center text-secondary mb-5">
            <span className="material-symbols-outlined text-[40px]">favorite</span>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface">
            {isLoading ? 'Checking for likes…' : 'No likes yet'}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-[270px] mt-2 leading-relaxed">
            {isLoading
              ? 'Your incoming likes will appear here.'
              : 'When someone likes your profile, you’ll see them here. Like them back to make a match.'}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3 w-full">
          {likes.map((person) => {
            const isLiking = likingUserId === person.id;
            return (
              <div
                key={person.id}
                className="flex items-center justify-between gap-3 px-4 min-h-[84px] rounded-[24px] bg-surface-container-lowest shadow-[0_8px_24px_rgba(139,124,246,0.10)]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar
                    emoji="✨"
                    gradient="from-primary-fixed to-secondary-fixed"
                    size="md"
                    label={person.nickname}
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-subhead-lg text-subhead-lg text-on-surface font-extrabold truncate">
                      {person.nickname}
                    </span>
                    <span className="font-label-md text-label-md text-on-surface-variant truncate">
                      Liked your profile
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={Boolean(likingUserId)}
                  onClick={() => {
                    haptic('medium');
                    onLikeBack?.(person);
                  }}
                  aria-label={`Like ${person.nickname} back`}
                  className="flex-shrink-0 h-11 px-4 rounded-full bg-secondary text-on-secondary font-label-md text-label-md font-bold flex items-center gap-1.5 shadow-md shadow-secondary/20 disabled:opacity-60"
                >
                  <span className={`material-symbols-outlined text-[19px] ${isLiking ? 'animate-pulse' : 'material-symbols-filled'}`}>
                    {isLiking ? 'hourglass_top' : 'favorite'}
                  </span>
                  <span>{isLiking ? 'Sending' : 'Like back'}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
