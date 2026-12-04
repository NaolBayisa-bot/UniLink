export function ContactExchange({
  match, isUnlocked, isNoUsername, isWaiting, sharing,
  cleanHandle, telegramUrl, onCopyUsername, onOpenTelegram, onShare,
}) {
  const handleCopyUsername = onCopyUsername;
  const handleOpenTelegram = onOpenTelegram;
  const handleShareClick = onShare;
  return (
    <>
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
    </>
  );
}
