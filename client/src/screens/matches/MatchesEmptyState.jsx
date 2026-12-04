import { useState } from 'react';
import { haptic } from '../../lib/telegram.js';

export function MatchesEmptyState({ onGoToDiscover }) {
  const [heartBounce, setHeartBounce] = useState(false);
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
