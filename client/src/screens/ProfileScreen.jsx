import React, { useState } from 'react';
import { BottomSheet } from '../components/ui/BottomSheet.jsx';
import { AVATAR_EMOJIS } from '../data/uiOptions.js';
import { haptic } from '../lib/telegram.js';

export function ProfileScreen({ profile, onEditDetails, onChangeEmoji, onShowToast }) {
  const [sheet, setSheet] = useState(null); // 'avatar' | 'safety' | 'help'

  return (
    <div className="flex flex-col w-full pb-6 space-y-space-lg">
      {/* Profile Identity Header */}
      <section className="flex flex-col items-center text-center pt-2">
        <div
          className="relative group cursor-pointer"
          onClick={() => {
            haptic('light');
            setSheet('avatar');
          }}
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-secondary-fixed via-primary-fixed to-surface-container flex items-center justify-center shadow-[0_8px_24px_rgba(139,124,246,0.22)] select-none transition-transform active:scale-95 duration-200">
            <span aria-label={profile.nickname} className="text-4xl filter drop-shadow-sm select-none" role="img">
              {profile.emoji || '🥭'}
            </span>
          </div>
          <button
            type="button"
            aria-label="Change avatar"
            onClick={(e) => {
              e.stopPropagation();
              haptic('light');
              setSheet('avatar');
            }}
            className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md shadow-primary/30 transition-transform active:scale-90 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">photo_camera</span>
          </button>
        </div>

        <div className="mt-space-md flex flex-col items-center">
          <div className="flex items-center gap-space-xs">
            <h1 className="font-headline-lg text-headline-lg text-on-surface">
              {profile.nickname}
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[12px] mr-0.5 material-symbols-filled">
                verified
              </span>
              Verified
            </span>
          </div>
          <p className="font-subhead-sm text-subhead-sm text-on-surface-variant flex items-center gap-1 mt-0.5">
            <span>{profile.department}</span>
            <span className="inline-block w-1 h-1 rounded-full bg-outline-variant" />
            <span>{profile.classYear || "Class of '26"}</span>
          </p>
        </div>
      </section>

      {/* Card: My Details */}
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

      {/* Card: Who sees what */}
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

      {/* Support & Safety Action List */}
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

      <div className="text-center pt-1">
        <p className="font-label-sm text-label-sm text-outline">
          Unilink Campus Network • Version 2.4.0
        </p>
      </div>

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
    </div>
  );
}
