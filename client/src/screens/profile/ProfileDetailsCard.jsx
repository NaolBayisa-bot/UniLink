import { haptic } from '../../lib/telegram.js';

export function ProfileDetailsCard({ profile, onEditDetails }) {
  return (
<section className="bg-surface-container-lowest rounded-lg p-space-lg shadow-[0_8px_24px_rgba(139,124,246,0.08)] flex flex-col gap-space-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">My details</h2>
          <span className="font-label-sm text-label-sm text-primary px-2.5 py-1 rounded-full bg-surface-container-high">
            Public &amp; Matches
          </span>
        </div>

        <div className="flex flex-col space-y-space-xs">
          <button
            type="button"
            onClick={() => {
              haptic('light');
              onEditDetails('nickname');
            }}
            className="w-full flex items-center justify-between py-2.5 px-3 rounded-DEFAULT hover:bg-surface-container-low active:bg-surface-container transition-colors text-left group cursor-pointer"
          >
            <div className="flex flex-col min-w-0 pr-2">
              <span className="font-label-md text-label-md text-on-surface-variant">Nickname</span>
              <span className="font-subhead-lg text-subhead-lg text-on-surface truncate">
                {profile.nickname}
              </span>
            </div>
            <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors text-[20px] shrink-0">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              haptic('light');
              onEditDetails('realName');
            }}
            className="w-full flex items-center justify-between py-2.5 px-3 rounded-DEFAULT hover:bg-surface-container-low active:bg-surface-container transition-colors text-left group cursor-pointer"
          >
            <div className="flex flex-col min-w-0 pr-2">
              <span className="font-label-md text-label-md text-on-surface-variant">Real name</span>
              <span className="font-subhead-lg text-subhead-lg text-on-surface truncate">
                {profile.realName}
              </span>
            </div>
            <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors text-[20px] shrink-0">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              haptic('light');
              onEditDetails('department');
            }}
            className="w-full flex items-center justify-between py-2.5 px-3 rounded-DEFAULT hover:bg-surface-container-low active:bg-surface-container transition-colors text-left group cursor-pointer"
          >
            <div className="flex flex-col min-w-0 pr-2">
              <span className="font-label-md text-label-md text-on-surface-variant">
                Department
              </span>
              <span className="font-subhead-lg text-subhead-lg text-on-surface truncate">
                {profile.department}
              </span>
            </div>
            <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors text-[20px] shrink-0">
              chevron_right
            </span>
          </button>

          <div className="w-full flex items-center justify-between py-2.5 px-3 rounded-DEFAULT bg-surface-container-low/60 select-none">
            <div className="flex flex-col min-w-0 pr-2">
              <div className="flex items-center gap-1">
                <span className="font-label-md text-label-md text-on-surface-variant">Gender</span>
                <span className="material-symbols-outlined text-outline text-[14px]">lock</span>
              </div>
              <span className="font-subhead-lg text-subhead-lg text-on-surface">
                {profile.gender}
              </span>
            </div>
            <span className="inline-flex items-center font-label-sm text-label-sm text-outline bg-surface-container px-2 py-0.5 rounded-full shrink-0">
              Fixed ID
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            haptic('light');
            onEditDetails();
          }}
          className="mt-1 w-full h-[52px] rounded-full bg-primary-fixed text-on-primary-fixed-variant font-subhead-lg text-subhead-lg flex items-center justify-center gap-2 hover:bg-surface-variant active:scale-[0.98] transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">edit</span>
          <span>Edit details</span>
        </button>
      </section>
  );
}
