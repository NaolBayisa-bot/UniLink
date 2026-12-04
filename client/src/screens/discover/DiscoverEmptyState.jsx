import { haptic } from '../../lib/telegram.js';

export function DiscoverEmptyState({ isRefreshing, onRefresh }) {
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
