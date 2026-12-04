export function PrivacyGuide() {
  return (
<section className="bg-surface-container rounded-lg p-space-lg shadow-sm flex flex-col gap-space-md">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-primary">
              <span className="material-symbols-outlined text-[20px] material-symbols-filled">
                visibility
              </span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">Who sees what</h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
              Student privacy built-in: information reveals step-by-step.
            </p>
          </div>
          <span className="text-xl shrink-0 select-none">✨</span>
        </div>

        <div className="bg-surface-container-lowest rounded-DEFAULT p-space-md flex flex-col gap-space-md">
          <div className="relative flex items-center justify-between px-4 pt-1">
            <div className="absolute left-6 right-6 top-[18px] h-1 bg-surface-container-highest z-0">
              <div className="w-1/2 h-full bg-primary rounded-full" />
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[16px]">check</span>
              </div>
              <span className="font-label-sm text-label-sm text-primary mt-1">Browse</span>
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-[16px]">favorite</span>
              </div>
              <span className="font-label-sm text-label-sm text-primary mt-1">Match</span>
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <div className="w-7 h-7 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center">
                <span className="material-symbols-outlined text-[16px]">lock</span>
              </div>
              <span className="font-label-sm text-label-sm text-outline mt-1">Contact</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <div className="flex items-center gap-3 p-2.5 rounded-DEFAULT bg-surface-container-low/70">
              <div className="w-6 h-6 rounded-full bg-primary-fixed text-on-primary-fixed-variant flex items-center justify-center font-label-sm text-label-sm shrink-0">
                1
              </div>
              <div className="min-w-0">
                <p className="font-subhead-sm text-subhead-sm text-on-surface font-bold">
                  Nickname &amp; Avatar
                </p>
                <p className="font-label-md text-label-md text-on-surface-variant truncate">
                  Visible to campus community in discovery
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-2.5 rounded-DEFAULT bg-surface-container-low/70">
              <div className="w-6 h-6 rounded-full bg-primary-fixed text-on-primary-fixed-variant flex items-center justify-center font-label-sm text-label-sm shrink-0">
                2
              </div>
              <div className="min-w-0">
                <p className="font-subhead-sm text-subhead-sm text-on-surface font-bold">
                  Real name &amp; Department
                </p>
                <p className="font-label-md text-label-md text-on-surface-variant truncate">
                  Unlocked when you mutually match
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-2.5 rounded-DEFAULT bg-surface-container-high/40">
              <div className="w-6 h-6 rounded-full bg-surface-container-highest text-outline flex items-center justify-center font-label-sm text-label-sm shrink-0">
                3
              </div>
              <div className="min-w-0">
                <p className="font-subhead-sm text-subhead-sm text-on-surface font-bold">
                  Telegram handle
                </p>
                <p className="font-label-md text-label-md text-on-surface-variant truncate">
                  Shared only after both tap &apos;Connect&apos;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
