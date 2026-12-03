import React, { useState } from 'react';
import { Avatar } from '../components/ui/Avatar.jsx';
import { RevealLadder } from '../components/ui/RevealLadder.jsx';
import {
  BlockConfirmSheet,
  MatchMenuSheet,
  ReportSheet,
  UnmatchConfirmSheet,
} from '../components/features/SafetySheets.jsx';
import { getMatchContactState } from '../data/uiOptions.js';
import {
  buildTelegramProfileUrl,
  copyTextToClipboard,
  haptic,
  openTelegramUserLink,
  useTelegramBackButton,
} from '../lib/telegram.js';

export function MatchDetailScreen({
  match,
  onBack,
  onShareContact,
  onUnmatch,
  onBlock,
  onReport,
  onShowToast,
}) {
  const [sharing, setSharing] = useState(false);
  const [activeSheet, setActiveSheet] = useState(null); // 'menu' | 'unmatch' | 'block' | 'report'

  useTelegramBackButton(true, onBack);

  if (!match) return null;

  const contactState = getMatchContactState(match);
  const isWaiting = contactState === 'waiting';
  const isUnlocked = contactState === 'unlocked';
  const isNoUsername = contactState === 'no_username';
  const isStep3 = isUnlocked || isNoUsername;

  const cleanHandle = (match.telegramUsername || '').replace(/^@+/, '');
  const telegramUrl = buildTelegramProfileUrl(cleanHandle);

  const handleShareClick = () => {
    if (sharing) return;
    haptic('medium');
    setSharing(true);
    setTimeout(() => {
      setSharing(false);
      onShareContact(match.id);
    }, 450);
  };

  const handleCopyUsername = async () => {
    const handle = `@${cleanHandle}`;
    const ok = await copyTextToClipboard(handle);
    haptic(ok ? 'success' : 'light');
    onShowToast?.(ok ? `Copied ${handle}` : `Handle: ${handle}`);
  };

  const handleOpenTelegram = (e) => {
    if (!telegramUrl) return;
    const openedViaSdk = openTelegramUserLink(cleanHandle);
    if (openedViaSdk) {
      e.preventDefault();
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-surface pt-safe pb-safe">
      <div className="flex flex-col w-full px-margin pb-10 pt-2 space-y-space-lg">
        {/* Top Action Bar */}
        <div className="flex items-center justify-between w-full px-space-xs pt-1">
          <button
            type="button"
            aria-label="Back to matches"
            onClick={() => {
              haptic('light');
              onBack();
            }}
            className="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-[0_4px_16px_rgba(139,124,246,0.12)] flex items-center justify-center text-on-surface active:scale-95 transition-all hover:bg-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back_ios_new</span>
          </button>

          <button
            type="button"
            aria-label="Match settings and actions"
            onClick={() => {
              haptic('light');
              setActiveSheet('menu');
            }}
            className="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md shadow-[0_4px_16px_rgba(139,124,246,0.12)] flex items-center justify-center text-on-surface active:scale-95 transition-all hover:bg-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">more_horiz</span>
          </button>
        </div>

        {/* Profile Header Hero */}
        <section className="flex flex-col items-center text-center space-y-space-sm">
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-primary-fixed-dim/40 blur-xl scale-110 pointer-events-none" />
            <Avatar
              emoji={match.emoji}
              gradient="from-surface-container-highest via-surface-container-low to-secondary-fixed"
              size="xl"
              verified
              label={`${match.nickname} avatar`}
              className="shadow-[0_8px_24px_rgba(139,124,246,0.18)]"
            />
          </div>

          <div className="pt-space-xs flex items-center gap-1.5 justify-center">
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              {match.nickname}
            </h1>
            <span className="text-secondary-container select-none text-[20px] drop-shadow-sm">
              ✨
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high shadow-sm">
            <span className="w-2 h-2 rounded-full bg-tertiary-container animate-pulse" />
            <span className="font-label-md text-label-md text-primary font-bold">
              {match.matchedLabel || 'Matched today'}
            </span>
          </div>
        </section>

        {/* Reveal Ladder */}
        <RevealLadder step={isStep3 ? 3 : 2} unlocked={isStep3} waiting={isWaiting} />

        {/* Card 1: About Match */}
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

        {/* Card 2: Contact Exchange State */}
        {isUnlocked && (
          <section className="rounded-xl p-space-lg shadow-[0_8px_24px_rgba(139,124,246,0.10)] relative overflow-hidden flex flex-col items-center text-center space-y-space-md border-2 border-[#A7F3D0] bg-[#E3F7EF] dark:bg-[#143328] dark:border-[#298365]">
            <div className="absolute top-3 left-6 w-2.5 h-2.5 rounded-full bg-tertiary-fixed opacity-80 pointer-events-none" />
            <div className="absolute top-6 left-14 w-2 h-2 rounded-full bg-secondary-fixed opacity-70 pointer-events-none" />
            <div className="absolute top-3 right-8 w-2 h-2 rounded-full bg-primary-fixed-dim opacity-80 pointer-events-none" />
            <div className="absolute top-7 right-14 w-2.5 h-2.5 rounded-full bg-secondary-container opacity-60 pointer-events-none" />

            <div className="relative w-14 h-14 rounded-full bg-surface-container-lowest shadow-sm flex items-center justify-center">
              <span aria-label="Unlocked lock" className="text-[26px] select-none" role="img">
                🔓
              </span>
            </div>

            <div className="space-y-space-xs max-w-xs">
              <h3 className="font-headline-sm text-[20px] font-bold text-on-surface tracking-tight leading-tight">
                Contact unlocked! 🎉
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {match.nickname} shared their Telegram contact handle with you.
              </p>
            </div>

            <div className="w-full flex items-center justify-between px-4 py-3 rounded-full bg-surface-container-lowest border border-outline-variant/60 shadow-sm">
              <div className="flex items-center gap-2 min-w-0">
                <span className="material-symbols-outlined text-[18px] text-primary flex-shrink-0">
                  alternate_email
                </span>
                <span className="font-headline-sm text-[18px] font-bold text-on-surface tracking-wide select-all truncate">
                  @{cleanHandle}
                </span>
              </div>
              <button
                type="button"
                aria-label="Copy username"
                onClick={handleCopyUsername}
                className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-container-highest flex items-center justify-center text-primary active:scale-95 transition-transform flex-shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">content_copy</span>
              </button>
            </div>

            {telegramUrl && (
              <div className="w-full pt-space-xs">
                <a
                  href={telegramUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                  onClick={handleOpenTelegram}
                  className="w-full h-[52px] rounded-full bg-primary text-on-primary font-subhead-lg text-subhead-lg flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(89,73,192,0.25)] hover:opacity-95 active:scale-[0.98] transition-all"
                >
                  <span className="material-symbols-outlined text-[20px]">send</span>
                  <span>Open in Telegram</span>
                </a>
              </div>
            )}
          </section>
        )}

        {isNoUsername && (
          <section className="rounded-xl p-space-lg shadow-[0_8px_24px_rgba(139,124,246,0.10)] relative overflow-hidden flex flex-col items-center text-center space-y-space-md border-2 border-[#A7F3D0] bg-[#E3F7EF] dark:bg-[#143328] dark:border-[#298365]">
            <div className="absolute top-3 left-6 w-2.5 h-2.5 rounded-full bg-tertiary-fixed opacity-80 pointer-events-none" />
            <div className="absolute top-6 left-14 w-2 h-2 rounded-full bg-secondary-fixed opacity-70 pointer-events-none" />
            <div className="absolute top-3 right-8 w-2 h-2 rounded-full bg-primary-fixed-dim opacity-80 pointer-events-none" />
            <div className="absolute top-7 right-14 w-2.5 h-2.5 rounded-full bg-secondary-container opacity-60 pointer-events-none" />

            <img
              alt="No Public Username"
              className="w-36 h-28 mx-auto object-contain my-2 select-none"
              src="/assets/aistudio/screen_c8ef5e5f.png"
            />

            <div className="space-y-space-xs max-w-xs px-2">
              <h3 className="font-headline-sm text-[18px] font-bold text-on-surface tracking-tight leading-snug">
                {match.nickname} doesn&apos;t have a public Telegram username yet.
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                They need to set a public @username in their Telegram settings before their link
                can be opened directly.
              </p>
            </div>
          </section>
        )}

        {isWaiting && (
          <section className="bg-surface-container-high rounded-lg p-space-lg shadow-[0_8px_24px_rgba(139,124,246,0.10)] relative overflow-hidden flex flex-col items-center text-center space-y-space-md">
            <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-secondary-fixed/50 blur-2xl pointer-events-none" />
            <div className="relative w-14 h-14 rounded-full bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary">
              <span aria-label="Hourglass" className="text-[26px] select-none" role="img">
                ⏳
              </span>
            </div>
            <div className="space-y-space-xs max-w-xs">
              <h3 className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
                You shared! Waiting for {match.nickname}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                We&apos;ll unlock their @username as soon as they agree.
              </p>
            </div>
            <div className="w-full pt-space-xs">
              <button
                type="button"
                disabled
                className="w-full h-[52px] rounded-full bg-surface-container-highest text-primary/70 font-subhead-lg text-subhead-lg flex items-center justify-center gap-2 cursor-not-allowed shadow-none select-none"
              >
                <span className="material-symbols-outlined text-[18px] animate-spin">sync</span>
                <span>Waiting for {match.nickname}...</span>
              </button>
              <div className="flex items-center justify-center gap-1.5 mt-2.5">
                <span className="material-symbols-outlined text-[13px] text-primary">
                  notifications
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  You will be notified once {match.nickname} shares back
                </span>
              </div>
            </div>
          </section>
        )}

        {!isUnlocked && !isNoUsername && !isWaiting && (
          <section className="bg-surface-container-high rounded-lg p-space-lg shadow-[0_8px_24px_rgba(139,124,246,0.10)] relative overflow-hidden flex flex-col items-center text-center space-y-space-md">
            <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-secondary-fixed/50 blur-2xl pointer-events-none" />
            <div className="relative w-14 h-14 rounded-full bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary">
              <span aria-label="Padlock" className="text-[26px] select-none" role="img">
                {match.theirContactShared ? '💌' : '🔒'}
              </span>
            </div>
            <div className="space-y-space-xs max-w-xs">
              <h3 className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
                {match.theirContactShared
                  ? `${match.nickname} shared their contact!`
                  : 'Contact stays private for now'}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {match.theirContactShared
                  ? `Share your Telegram to unlock ${match.nickname}'s @username right away.`
                  : `Share your Telegram and ${match.nickname} can share theirs. You both need to agree before handles are revealed.`}
              </p>
            </div>
            <div className="w-full pt-space-xs">
              <button
                type="button"
                disabled={sharing}
                onClick={handleShareClick}
                className="w-full h-[52px] rounded-full bg-primary hover:bg-primary/95 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-on-primary font-subhead-lg text-subhead-lg shadow-[0_6px_20px_rgba(89,73,192,0.32)] cursor-pointer disabled:opacity-85"
              >
                {sharing ? (
                  <>
                    <span className="material-symbols-outlined text-[20px] animate-spin">sync</span>
                    <span>Sharing handle...</span>
                  </>
                ) : (
                  <>
                    <span>Share my Telegram</span>
                    <span aria-label="Speech bubble" className="text-[17px]" role="img">
                      💬
                    </span>
                  </>
                )}
              </button>
              <div className="flex items-center justify-center gap-1.5 mt-2.5">
                <span className="material-symbols-outlined text-[13px] text-tertiary">shield</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Only your Telegram username is shared
                </span>
              </div>
            </div>
          </section>
        )}

        {/* Campus Vibe Micro-Prompt */}
        <div className="px-space-sm flex items-center justify-between gap-2 text-on-surface-variant font-label-md text-label-md">
          <span className="flex items-center gap-1 min-w-0 truncate">
            <span>☕</span> <span className="truncate">{match.vibe}</span>
          </span>
          <span className="text-outline-variant shrink-0">•</span>
          <span className="shrink-0">{match.campusSpot}</span>
        </div>

        {/* Footer Safety Note */}
        <footer className="pt-space-xs pb-4 text-center">
          <p className="font-label-sm text-label-sm text-on-surface-variant/80 tracking-wide">
            Changed your mind? Use the{' '}
            <button
              type="button"
              onClick={() => setActiveSheet('menu')}
              className="font-bold text-on-surface underline underline-offset-2 cursor-pointer"
            >
              ...
            </button>{' '}
            menu to unmatch.
          </p>
        </footer>
      </div>

      {/* Safety Bottom Sheets */}
      <MatchMenuSheet
        open={activeSheet === 'menu'}
        nickname={match.nickname}
        onClose={() => setActiveSheet(null)}
        onChooseUnmatch={() => setActiveSheet('unmatch')}
        onChooseBlock={() => setActiveSheet('block')}
        onChooseReport={() => setActiveSheet('report')}
      />

      <UnmatchConfirmSheet
        open={activeSheet === 'unmatch'}
        nickname={match.nickname}
        onClose={() => setActiveSheet(null)}
        onConfirm={() => {
          setActiveSheet(null);
          onUnmatch(match.id);
        }}
      />

      <BlockConfirmSheet
        open={activeSheet === 'block'}
        nickname={match.nickname}
        onClose={() => setActiveSheet(null)}
        onConfirm={() => {
          setActiveSheet(null);
          onBlock(match.id);
        }}
      />

      <ReportSheet
        open={activeSheet === 'report'}
        nickname={match.nickname}
        onClose={() => setActiveSheet(null)}
        onSubmitReport={(reason) => {
          setActiveSheet(null);
          onReport(match.id, reason);
        }}
      />
    </div>
  );
}
