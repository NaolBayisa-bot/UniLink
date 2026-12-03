import React, { useState } from 'react';
import { haptic } from '../lib/telegram.js';

function SystemShell({ children }) {
  return (
    <div className="min-h-screen bg-surface font-body-md text-on-surface antialiased flex flex-col justify-between selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      <div aria-hidden="true" className="h-14 w-full shrink-0 select-none pointer-events-none pt-safe" />
      <main className="flex-1 flex flex-col items-center justify-center w-full px-margin bg-surface pb-safe">
        <div className="flex flex-col w-full items-center justify-center my-auto px-margin py-space-xl">
          {children}
        </div>
      </main>
    </div>
  );
}

export function OpenInTelegramState() {
  return (
    <SystemShell>
      <div className="relative flex flex-col items-center justify-center w-full max-w-sm mx-auto text-center">
        <div
          aria-hidden="true"
          className="absolute -top-10 w-48 h-48 bg-surface-container-high rounded-full blur-2xl opacity-60 pointer-events-none"
        />
        <div className="relative z-10 w-[140px] h-[140px] mx-auto mb-6 flex items-center justify-center">
          <img
            alt="Telegram Paper Plane Graphic"
            className="w-[140px] h-[140px] mx-auto object-contain select-none drop-shadow-sm transition-transform duration-300 active:scale-95"
            height="140"
            width="140"
            src="/assets/aistudio/screen_2a8f74a4.png"
          />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm shadow-sm select-none">
          <span className="text-xs">✨</span>
          <span>Campus Dating &amp; Social</span>
        </div>

        <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight text-center mb-2">
          Open Unilink in Telegram
        </h1>

        <p className="font-body-md text-body-md text-on-surface-variant text-center mb-8 max-w-[260px] mx-auto leading-relaxed">
          This app works inside Telegram.
        </p>

        <a
          className="group relative inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-on-primary font-subhead-lg text-subhead-lg py-3.5 px-8 rounded-full shadow-lg transition-all duration-200 active:scale-[0.98] w-full max-w-[280px] mx-auto select-none"
          href="https://t.me"
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="material-symbols-outlined text-[20px] material-symbols-filled transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
            send
          </span>
          <span>Open in Telegram</span>
        </a>

        <p className="mt-4 font-label-sm text-label-sm text-outline flex items-center justify-center gap-1 select-none">
          <span className="material-symbols-outlined text-[14px]">lock</span>
          <span>Verified student network • Discreet &amp; secure</span>
        </p>

      </div>
    </SystemShell>
  );
}

export function SessionExpiredState({ onReconnect }) {
  const [reconnecting, setReconnecting] = useState(false);

  const handleReconnect = () => {
    if (reconnecting) return;
    haptic('medium');
    setReconnecting(true);
    setTimeout(() => {
      setReconnecting(false);
      onReconnect?.();
    }, 800);
  };

  return (
    <SystemShell>
      <div className="relative flex flex-col items-center justify-center w-full max-w-[320px] select-none">
        <div className="absolute -top-10 w-48 h-48 bg-surface-container-high rounded-full blur-3xl opacity-60 pointer-events-none -z-10" />
        <div className="relative flex items-center justify-center w-[140px] h-[140px] mx-auto mb-6">
          <div className="absolute inset-0 bg-primary-fixed/40 rounded-full scale-110 blur-md -z-10" />
          <img
            alt="Session Expired Clock Graphic"
            className="w-[140px] h-[140px] mx-auto object-contain transition-transform duration-500 hover:scale-105"
            height="140"
            width="140"
            src="/assets/aistudio/screen_d43dc272.png"
          />
          <span
            className="absolute -top-1 -right-2 text-secondary-container text-lg animate-bounce"
            style={{ animationDuration: '2.5s' }}
          >
            ✨
          </span>
          <span className="absolute -bottom-1 -left-2 text-primary text-sm opacity-70 animate-pulse">
            💤
          </span>
        </div>

        <h1 className="font-headline-lg text-headline-lg text-on-surface text-center mb-2 tracking-tight">
          Session expired
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant text-center mb-8 max-w-[260px] mx-auto leading-relaxed">
          Let&apos;s sign you back in.
        </p>

        <button
          type="button"
          disabled={reconnecting}
          onClick={handleReconnect}
          className="group relative flex items-center justify-center gap-2 w-full max-w-[280px] h-[52px] bg-primary active:scale-[0.98] transition-all duration-200 rounded-full text-on-primary font-subhead-lg text-subhead-lg shadow-lg hover:shadow-primary/30 active:bg-primary-container disabled:opacity-80 cursor-pointer"
        >
          <span
            className={`material-symbols-outlined text-[20px] ${
              reconnecting ? 'animate-spin' : 'transition-transform duration-300 group-hover:rotate-180'
            }`}
          >
            sync
          </span>
          <span>{reconnecting ? 'Reconnecting...' : 'Reconnect'}</span>
        </button>

        <div className="mt-8 flex items-center justify-center gap-1.5 opacity-60">
          <span className="w-1.5 h-1.5 rounded-full bg-outline-variant" />
          <span className="font-label-sm text-label-sm text-outline tracking-wider uppercase">
            Campus Mini App
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-outline-variant" />
        </div>
      </div>
    </SystemShell>
  );
}

export function OfflineState({ onRetry }) {
  const [retrying, setRetrying] = useState(false);

  const handleRetry = () => {
    if (retrying) return;
    haptic('light');
    setRetrying(true);
    setTimeout(() => {
      setRetrying(false);
      onRetry?.();
    }, 800);
  };

  return (
    <SystemShell>
      <div className="relative w-full max-w-[320px] flex flex-col items-center">
        <div
          aria-hidden="true"
          className="absolute -top-10 w-44 h-44 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none -z-10"
        />
        <div className="relative mb-6 flex items-center justify-center">
          <div className="w-[140px] h-[140px] rounded-full bg-surface-container flex items-center justify-center shadow-sm">
            <img
              alt="Offline Cloud Graphic"
              className="w-[140px] h-[140px] object-contain select-none pointer-events-none"
              height="140"
              width="140"
              src="/assets/aistudio/screen_fb26ddcf.png"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute top-1 right-2 text-primary text-base animate-bounce"
            style={{ animationDuration: '2.5s' }}
          >
            ✨
          </span>
          <span
            aria-hidden="true"
            className="absolute -bottom-1 left-3 text-secondary text-xs opacity-75 animate-pulse"
          >
            💫
          </span>
        </div>

        <h1 className="font-headline-lg text-headline-lg text-on-surface text-center mb-2 tracking-tight">
          No connection
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant text-center mb-8 max-w-[260px] leading-relaxed">
          Check your internet and try again.
        </p>

        <button
          type="button"
          disabled={retrying}
          onClick={handleRetry}
          className="group relative w-full max-w-[280px] h-[52px] bg-primary text-on-primary font-subhead-lg text-subhead-lg rounded-full shadow-[0_8px_24px_rgba(89,73,192,0.28)] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 overflow-hidden cursor-pointer disabled:opacity-90"
        >
          {retrying ? (
            <span className="inline-flex items-center justify-center gap-2">
              <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              <span>Checking...</span>
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[20px] transition-transform duration-300 group-hover:rotate-180">
                refresh
              </span>
              <span>Try again</span>
            </span>
          )}
        </button>
      </div>
    </SystemShell>
  );
}

export function AccountDisabledState() {
  return (
    <SystemShell>
      <div className="w-full max-w-[340px] flex flex-col items-center justify-center text-center">
        <div className="relative mb-6 flex items-center justify-center">
          <div className="absolute -inset-3 bg-surface-container rounded-full blur-xl opacity-80 pointer-events-none" />
          <img
            alt="Account Disabled Shield Graphic"
            className="w-[140px] h-[140px] mx-auto object-contain relative z-10 select-none pointer-events-none"
            height="140"
            width="140"
            src="/assets/aistudio/screen_9f260fc8.png"
          />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm mb-4">
          <span className="w-2 h-2 rounded-full bg-outline opacity-60" />
          <span>Status notice</span>
        </div>

        <h1 className="font-headline-lg text-headline-lg font-black text-on-surface tracking-tight mb-2">
          Account unavailable
        </h1>
        <p className="font-body-md text-subhead-sm text-outline mb-8 max-w-[280px] mx-auto leading-relaxed">
          Your account has been disabled. If you think this is a mistake, contact support.
        </p>

        <a
          className="inline-block text-center font-subhead-lg text-subhead-lg font-bold text-primary hover:text-on-primary-fixed-variant underline underline-offset-4 cursor-pointer transition-colors duration-150 active:scale-95"
          href="mailto:support@unilink.campus?subject=Account%20Review%20Request"
        >
          Contact support
        </a>
      </div>
    </SystemShell>
  );
}
