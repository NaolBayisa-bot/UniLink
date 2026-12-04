import React from 'react';
import { haptic } from '../lib/telegram.js';

const TABS = [
  { id: 'discover', label: 'Discover', icon: 'explore' },
  { id: 'likes', label: 'Likes', icon: 'favorite_border' },
  { id: 'matches', label: 'Matches', icon: 'handshake' },
  { id: 'profile', label: 'Profile', icon: 'person' },
];

export function TabBar({ activeTab, onSelectTab, hasMatchNotification, receivedLikeCount = 0 }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 inset-x-0 z-50 pb-safe bg-surface-container-lowest/85 backdrop-blur-xl shadow-[0_-4px_16px_rgba(139,124,246,0.08)]"
    >
      <div className="grid grid-cols-4 items-center h-16 w-full max-w-[420px] mx-auto px-1 sm:px-3">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => {
                if (!isActive) haptic('light');
                onSelectTab(tab.id);
              }}
              className={`flex min-w-0 w-full h-14 flex-col items-center justify-center gap-0.5 px-0.5 rounded-2xl transition-all cursor-pointer ${
                isActive
                  ? 'bg-surface-variant text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span
                className={`relative material-symbols-outlined text-[22px] leading-6 ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
              >
                {tab.icon}
                {tab.id === 'matches' && hasMatchNotification && (
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-secondary rounded-full ring-2 ring-surface-container-lowest" />
                )}
                {tab.id === 'likes' && receivedLikeCount > 0 && (
                  <span className="absolute -top-1 -right-2 min-w-4 h-4 px-1 rounded-full bg-secondary text-on-secondary text-[10px] leading-4 text-center font-bold ring-2 ring-surface-container-lowest">
                    {receivedLikeCount > 99 ? '99+' : receivedLikeCount}
                  </span>
                )}
              </span>
              <span className="font-label-sm text-label-sm text-[10px] sm:text-[11px] leading-none whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
