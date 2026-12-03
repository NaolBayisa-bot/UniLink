import React from 'react';
import { haptic } from '../lib/telegram.js';

const TABS = [
  { id: 'discover', label: 'Discover', icon: 'explore' },
  { id: 'matches', label: 'Matches', icon: 'favorite' },
  { id: 'profile', label: 'Profile', icon: 'person' },
];

export function TabBar({ activeTab, onSelectTab, hasMatchNotification }) {
  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 inset-x-0 z-50 pb-safe bg-surface-container-lowest/85 backdrop-blur-xl shadow-[0_-4px_16px_rgba(139,124,246,0.08)]"
    >
      <div className="flex justify-around items-center h-16 px-gutter max-w-[390px] mx-auto">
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
              className={`flex items-center justify-center gap-space-xs px-space-md py-space-xs rounded-full min-h-[44px] transition-all cursor-pointer ${
                isActive
                  ? 'bg-surface-variant text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span
                className={`relative material-symbols-outlined text-[24px] ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
              >
                {tab.icon}
                {tab.id === 'matches' && hasMatchNotification && (
                  <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-secondary rounded-full ring-2 ring-surface-container-lowest" />
                )}
              </span>
              <span className="font-label-md text-label-md">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
