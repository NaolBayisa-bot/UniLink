import { BottomSheet } from '../../components/ui/BottomSheet.jsx';
import { AVATAR_EMOJIS } from '../../data/uiOptions.js';
import { haptic } from '../../lib/telegram.js';

export function ProfileSheets({ profile, sheet, setSheet, onChangeEmoji, onShowToast }) {
  return (
    <>
      {/* Avatar Emoji Picker Sheet */}
      <BottomSheet
        open={sheet === 'avatar'}
        onClose={() => setSheet(null)}
        titleId="avatar-sheet-title"
      >
        <h3 id="avatar-sheet-title" className="font-headline-md text-headline-md text-on-surface mb-1">
          Pick your campus vibe
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant mb-4">
          Choose an avatar badge shown while browsing.
        </p>
        <div className="grid grid-cols-4 gap-3 mb-5">
          {AVATAR_EMOJIS.map((emoji) => {
            const active = profile.emoji === emoji;
            return (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  haptic('light');
                  onChangeEmoji(emoji);
                  setSheet(null);
                  onShowToast?.(`Updated avatar to ${emoji}`);
                }}
                className={`h-16 rounded-2xl text-3xl flex items-center justify-center transition-transform active:scale-95 cursor-pointer ${
                  active
                    ? 'bg-primary-fixed ring-2 ring-primary'
                    : 'bg-surface-container-low hover:bg-surface-container'
                }`}
              >
                {emoji}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setSheet(null)}
          className="w-full h-[52px] rounded-full bg-surface-container-high text-primary font-subhead-lg text-subhead-lg cursor-pointer"
        >
          Close
        </button>
      </BottomSheet>

      {/* Safety Tips Sheet */}
      <BottomSheet
        open={sheet === 'safety'}
        onClose={() => setSheet(null)}
        titleId="safety-sheet-title"
      >
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-lg">
            🛡️
          </div>
          <div>
            <h3 id="safety-sheet-title" className="font-headline-md text-headline-md text-on-surface">
              Campus Safety Tips
            </h3>
            <p className="font-label-md text-label-md text-on-surface-variant">
              Stay comfortable &amp; in control
            </p>
          </div>
        </div>
        <div className="space-y-2.5 mb-5">
          <div className="p-3 rounded-DEFAULT bg-surface-container-low">
            <p className="font-subhead-sm text-subhead-sm text-on-surface font-bold">
              Meet in public campus spots
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Start with coffee at North Quad, the library café, or daytime student union hangouts.
            </p>
          </div>
          <div className="p-3 rounded-DEFAULT bg-surface-container-low">
            <p className="font-subhead-sm text-subhead-sm text-on-surface font-bold">
              Share your handle when ready
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Your Telegram @username stays hidden until both of you choose to share.
            </p>
          </div>
          <div className="p-3 rounded-DEFAULT bg-surface-container-low">
            <p className="font-subhead-sm text-subhead-sm text-on-surface font-bold">
              Discreet unmatch, block &amp; report
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Use the ... menu on any match anytime—peers are never notified when you disconnect.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSheet(null)}
          className="w-full h-[52px] rounded-full bg-primary text-on-primary font-subhead-lg text-subhead-lg cursor-pointer"
        >
          Got it
        </button>
      </BottomSheet>

      {/* Help & Feedback Sheet */}
      <BottomSheet
        open={sheet === 'help'}
        onClose={() => setSheet(null)}
        titleId="help-sheet-title"
      >
        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-lg">
            💬
          </div>
          <div>
            <h3 id="help-sheet-title" className="font-headline-md text-headline-md text-on-surface">
              Help &amp; Feedback
            </h3>
            <p className="font-label-md text-label-md text-on-surface-variant">
              Student ambassadors &amp; support
            </p>
          </div>
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant mb-4 leading-relaxed">
          Have a suggestion for campus spots, noticed a bug, or need account help? Reach out to our
          student team anytime.
        </p>
        <div className="flex flex-col gap-2.5">
          <a
            href="mailto:support@unilink.campus?subject=Unilink%20Campus%20Feedback"
            onClick={() => setSheet(null)}
            className="w-full h-[52px] rounded-full bg-primary text-on-primary font-subhead-lg text-subhead-lg flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">mail</span>
            <span>Email campus support</span>
          </a>
          <button
            type="button"
            onClick={() => setSheet(null)}
            className="w-full h-[52px] rounded-full bg-surface-container-high text-primary font-subhead-lg text-subhead-lg cursor-pointer"
          >
            Close
          </button>
        </div>
      </BottomSheet>
    </>
  );
}
