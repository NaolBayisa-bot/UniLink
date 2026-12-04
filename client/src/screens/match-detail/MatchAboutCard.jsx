export function MatchAboutCard({ match }) {
  return (
<section className="bg-surface-container-lowest rounded-lg p-space-md shadow-[0_8px_24px_rgba(139,124,246,0.12)] space-y-space-md">
          <div className="flex items-center justify-between">
            <h2 className="font-subhead-lg text-subhead-lg text-on-surface">
              About {match.nickname}
            </h2>
            <span className="font-label-sm text-label-sm text-tertiary-container bg-surface-container px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px]">lock_open</span> Unlocked
            </span>
          </div>

          <div className="space-y-space-sm">
            <div className="flex items-center gap-3 p-3 rounded-DEFAULT bg-surface-container-low">
              <div className="w-9 h-9 rounded-full bg-surface-container-highest flex items-center justify-center text-primary flex-shrink-0">
                <span className="material-symbols-outlined text-[18px]">person</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Real Name
                </span>
                <span className="font-subhead-sm text-subhead-sm text-on-surface font-bold truncate">
                  {match.realName}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-DEFAULT bg-surface-container-low">
              <div className="w-9 h-9 rounded-full bg-surface-container-highest flex items-center justify-center text-primary flex-shrink-0">
                <span className="material-symbols-outlined text-[18px]">school</span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Major &amp; Faculty
                </span>
                <span className="font-subhead-sm text-subhead-sm text-on-surface font-bold truncate">
                  {match.department}
                </span>
              </div>
            </div>
          </div>
        </section>
  );
}
