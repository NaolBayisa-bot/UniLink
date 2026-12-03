import React from 'react';

export function RevealLadder({ step = 2, unlocked = false, waiting = false }) {
  const isStep3 = step >= 3 || unlocked;
  const fillWidth = isStep3 ? 'w-full' : 'w-1/2';

  return (
    <section className="bg-surface-container-lowest/80 backdrop-blur-sm rounded-lg p-space-md shadow-[0_8px_24px_rgba(139,124,246,0.08)] flex flex-col items-center">
      <div className="flex items-center justify-between w-full px-space-xs mb-3 gap-2">
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold">
          Campus Connection
        </span>
        {isStep3 ? (
          <span className="font-label-md text-label-md text-tertiary font-extrabold bg-tertiary-fixed/40 px-2.5 py-0.5 rounded-full text-right">
            Step 3 of 3: contact unlocked
          </span>
        ) : (
          <span className="font-label-md text-label-md text-primary font-extrabold bg-surface-container px-2.5 py-0.5 rounded-full">
            Step 2 of 3
          </span>
        )}
      </div>

      <div className="relative w-full flex items-center justify-between px-3">
        <div className="absolute left-6 right-6 top-[14px] h-[3px] bg-surface-container-highest rounded-full z-0 overflow-hidden">
          <div
            className={`${fillWidth} h-full bg-primary rounded-full transition-all duration-500`}
          />
        </div>

        {/* Step 1: Browse */}
        <div className="relative z-10 flex flex-col items-center gap-1">
          <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-[14px] material-symbols-filled">
              check
            </span>
          </div>
          <span className="font-label-sm text-label-sm font-semibold text-on-surface-variant">
            Browse
          </span>
        </div>

        {/* Step 2: Match */}
        <div className="relative z-10 flex flex-col items-center gap-1">
          <div className="relative flex items-center justify-center">
            {!isStep3 && (
              <div className="absolute inset-0 rounded-full bg-primary-fixed-dim animate-ping opacity-60" />
            )}
            <div
              className={`${
                isStep3 ? 'w-7 h-7' : 'w-8 h-8 shadow-[0_0_12px_rgba(89,73,192,0.4)]'
              } rounded-full bg-primary text-on-primary flex items-center justify-center`}
            >
              <span className="material-symbols-outlined text-[15px] material-symbols-filled">
                favorite
              </span>
            </div>
          </div>
          <span
            className={`font-label-sm text-label-sm ${
              isStep3 ? 'font-semibold text-on-surface-variant' : 'font-bold text-primary'
            }`}
          >
            Match
          </span>
        </div>

        {/* Step 3: Contact */}
        <div className="relative z-10 flex flex-col items-center gap-1">
          {isStep3 ? (
            <div className="relative flex items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-[0_0_12px_rgba(89,73,192,0.4)]">
                <span className="material-symbols-outlined text-[16px] text-tertiary-fixed font-bold material-symbols-filled">
                  check
                </span>
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-tertiary-container text-on-tertiary flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[9px] material-symbols-filled">
                  check
                </span>
              </span>
            </div>
          ) : waiting ? (
            <div className="relative flex items-center justify-center">
              <div className="w-7 h-7 rounded-full bg-surface-container-highest border border-primary/40 text-primary flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[13px]">hourglass_top</span>
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-surface animate-pulse" />
            </div>
          ) : (
            <div className="w-7 h-7 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center">
              <span className="material-symbols-outlined text-[13px]">lock</span>
            </div>
          )}
          <span
            className={`font-label-sm text-label-sm ${
              isStep3 || waiting ? 'font-bold text-primary' : 'font-semibold text-outline'
            }`}
          >
            Contact
          </span>
        </div>
      </div>
    </section>
  );
}
