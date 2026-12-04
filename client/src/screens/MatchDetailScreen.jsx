import React, { useState } from 'react';
import { MatchIdentity } from './match-detail/MatchIdentity.jsx';
import { MatchAboutCard } from './match-detail/MatchAboutCard.jsx';
import { ContactExchange } from './match-detail/ContactExchange.jsx';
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

        <MatchIdentity match={match} />

        {/* Reveal Ladder */}
        <RevealLadder step={isStep3 ? 3 : 2} unlocked={isStep3} waiting={isWaiting} />

        <MatchAboutCard match={match} />

        <ContactExchange
          match={match}
          isUnlocked={isUnlocked}
          isNoUsername={isNoUsername}
          isWaiting={isWaiting}
          sharing={sharing}
          cleanHandle={cleanHandle}
          telegramUrl={telegramUrl}
          onCopyUsername={handleCopyUsername}
          onOpenTelegram={handleOpenTelegram}
          onShare={handleShareClick}
        />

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
