import { haptic } from '../../lib/telegram.js';

export function ProfileActions({ onOpenSheet }) {
  const setSheet = onOpenSheet;
  return (
<section className="bg-surface-container-lowest rounded-lg p-space-xs shadow-[0_8px_24px_rgba(139,124,246,0.08)] flex flex-col">
        <button
          type="button"
          onClick={() => {
            haptic('light');
            setSheet('safety');
          }}
          className="w-full flex items-center justify-between p-3.5 rounded-DEFAULT hover:bg-surface-container-low active:bg-surface-container transition-colors group text-left cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center shrink-0">
              <span aria-label="Shield" className="text-lg" role="img">
                🛡️
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-subhead-lg text-subhead-lg text-on-surface">Safety tips</span>
              <span className="font-label-md text-label-md text-on-surface-variant">
                Campus dating best practices
              </span>
            </div>
          </div>
          <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors text-[20px]">
            chevron_right
          </span>
        </button>

        <div className="h-[1px] bg-surface-container-high mx-3" />

        <button
          type="button"
          onClick={() => {
            haptic('light');
            setSheet('help');
          }}
          className="w-full flex items-center justify-between p-3.5 rounded-DEFAULT hover:bg-surface-container-low active:bg-surface-container transition-colors group text-left cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0">
              <span aria-label="Chat" className="text-lg" role="img">
                💬
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-subhead-lg text-subhead-lg text-on-surface">
                Help and feedback
              </span>
              <span className="font-label-md text-label-md text-on-surface-variant">
                Reach out to campus ambassadors
              </span>
            </div>
          </div>
          <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors text-[20px]">
            chevron_right
          </span>
        </button>
      </section>
  );
}
