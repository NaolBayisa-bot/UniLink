import React from 'react';
import { haptic } from '../../lib/telegram.js';

const CONFETTI_PIECES = [
  { left: '10%', top: '12%', emoji: '✨', size: '18px' },
  { left: '84%', top: '16%', emoji: '💖', size: '16px' },
  { left: '18%', top: '34%', emoji: '💕', size: '17px' },
  { left: '88%', top: '42%', emoji: '✨', size: '20px' },
  { left: '12%', top: '68%', emoji: '🤍', size: '18px' },
  { left: '80%', top: '72%', emoji: '🌸', size: '16px' },
  { left: '26%', top: '20%', dot: '#E5DEFF', size: 10 },
  { left: '74%', top: '28%', dot: '#9DF4CF', size: 12 },
  { left: '14%', top: '52%', dot: '#FFAEDA', size: 9 },
  { left: '86%', top: '60%', dot: '#FFFFFF', size: 8 },
];

export function MatchCelebration({
  match,
  userNickname = '',
  onSeeProfile,
  onKeepBrowsing,
}) {
  if (!match) return null;

  const userInitial = (userNickname.trim()[0] || 'U').toUpperCase();

  return (
    <div className="fixed inset-0 z-[65] flex flex-col items-center bg-gradient-to-b from-[#8B7CF6] via-[#B892F7] to-[#F9A8D4] select-none overflow-hidden animate-fade-in">
      <div className="w-full max-w-[390px] h-full min-h-screen flex flex-col justify-between px-space-md pb-safe relative">
        {/* Confetti Layer */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {CONFETTI_PIECES.map((piece, idx) =>
            piece.emoji ? (
              <div
                key={idx}
                className="absolute animate-pulse"
                style={{
                  left: piece.left,
                  top: piece.top,
                  fontSize: piece.size,
                  opacity: 0.85,
                }}
              >
                {piece.emoji}
              </div>
            ) : (
              <div
                key={idx}
                className="absolute rounded-full"
                style={{
                  left: piece.left,
                  top: piece.top,
                  width: piece.size,
                  height: piece.size,
                  backgroundColor: piece.dot,
                  opacity: 0.85,
                }}
              />
            )
          )}
        </div>

        {/* Top Telegram Client Spacer */}
        <div className="w-full h-[56px] pt-safe flex items-center justify-between pointer-events-none z-10">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#9df4cf] animate-ping" />
            <span className="font-label-sm text-label-sm text-white tracking-wider uppercase">
              Campus Spark
            </span>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white text-label-md">
            ✨
          </div>
        </div>

        {/* Center Celebration Unit */}
        <div className="flex flex-col items-center justify-center my-auto z-10 w-full py-4 text-center">
          <div className="relative flex items-center justify-center mb-6">
            {/* User Avatar */}
            <div className="flex flex-col items-center">
              <div className="relative w-[86px] h-[86px] rounded-full bg-gradient-to-tr from-[#9df4cf] to-[#ffaeda] p-[4px] shadow-[0_12px_28px_rgba(43,37,64,0.18)]">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <span className="font-display text-display text-[#5949c0] font-black select-none tracking-tight">
                    {userInitial}
                  </span>
                </div>
              </div>
              <div className="mt-2.5 px-3 py-1 rounded-full bg-white/30 backdrop-blur-md shadow-sm">
                <span className="font-subhead-sm text-subhead-sm text-white font-bold">You</span>
              </div>
            </div>

            {/* Center Linking Heart */}
            <div className="absolute z-20 top-[25px] left-1/2 -translate-x-1/2 w-[38px] h-[38px] rounded-full bg-white shadow-[0_6px_20px_rgba(138,72,111,0.25)] flex items-center justify-center">
              <span className="material-symbols-outlined text-[#8a486f] text-headline-sm material-symbols-filled">
                favorite
              </span>
            </div>

            {/* Matched Peer Avatar */}
            <div className="flex flex-col items-center -ml-5">
              <div className="relative w-[86px] h-[86px] rounded-full bg-gradient-to-br from-[#e5deff] to-[#7263db] p-[4px] shadow-[0_12px_28px_rgba(43,37,64,0.18)]">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-[40px]">
                  {match.emoji}
                </div>
              </div>
              <div className="mt-2.5 px-3 py-1 rounded-full bg-white/30 backdrop-blur-md shadow-sm flex items-center gap-1">
                <span className="font-subhead-sm text-subhead-sm text-white font-bold">
                  {match.nickname}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#9df4cf]" />
              </div>
            </div>
          </div>

          <div className="space-y-2 max-w-[320px] px-2">
            <h1 className="font-display text-display text-white tracking-tight drop-shadow-sm font-extrabold">
              It&apos;s a match! 🎉
            </h1>
            <p className="font-body-lg text-body-lg text-white/95 font-medium leading-snug drop-shadow-sm">
              You and {match.nickname} liked each other.
            </p>
          </div>

          {match.icebreaker && (
            <div className="mt-6 mx-auto w-full max-w-[310px] bg-white/25 backdrop-blur-md rounded-lg p-3.5 text-left flex items-start gap-3 shadow-[0_4px_16px_rgba(92,75,195,0.12)]">
              <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center flex-shrink-0 text-white">
                <span className="material-symbols-outlined text-subhead-lg">chat_bubble</span>
              </div>
              <div className="min-w-0 flex-1">
                <span className="font-label-sm text-label-sm text-white/80 uppercase tracking-wider block">
                  {match.nickname}&apos;s Icebreaker
                </span>
                <p className="font-subhead-sm text-subhead-sm text-white font-semibold truncate mt-0.5">
                  {match.icebreaker}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Action Group */}
        <div className="w-full flex flex-col items-center gap-3 pt-4 pb-4 z-10">
          <button
            type="button"
            onClick={() => {
              haptic('medium');
              onSeeProfile(match.id);
            }}
            className="w-full h-[52px] rounded-full bg-white text-[#5949c0] font-subhead-lg text-subhead-lg flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(33,23,50,0.16)] active:scale-[0.98] transition-all cursor-pointer"
          >
            <span>See their profile</span>
            <span className="material-symbols-outlined text-body-lg font-bold">arrow_forward</span>
          </button>

          <button
            type="button"
            onClick={() => {
              haptic('light');
              onKeepBrowsing();
            }}
            className="w-full h-[46px] rounded-full bg-transparent text-white font-subhead-lg text-subhead-lg flex items-center justify-center hover:bg-white/10 active:opacity-80 transition-colors cursor-pointer"
          >
            Keep browsing
          </button>

          <div aria-hidden="true" className="h-[14px] w-full" />
        </div>
      </div>
    </div>
  );
}
