import { useEffect } from 'react';

export function getTelegramWebApp() {
  if (typeof window === 'undefined') return null;
  return window.Telegram?.WebApp || null;
}

export function isInsideTelegram() {
  const tg = getTelegramWebApp();
  return Boolean(tg && tg.initData && tg.initData.length > 0);
}

export function getInitialColorScheme() {
  const tg = getTelegramWebApp();
  if (tg?.colorScheme === 'dark' || tg?.colorScheme === 'light') {
    return tg.colorScheme;
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function initTelegramApp(onThemeChange) {
  const tg = getTelegramWebApp();
  if (!tg) return () => {};

  try {
    tg.ready();
    tg.expand();
  } catch {
    // Ignore when running in standalone browser preview
  }

  const handleTheme = () => {
    if (typeof onThemeChange === 'function') {
      onThemeChange(getInitialColorScheme());
    }
  };

  try {
    tg.onEvent?.('themeChanged', handleTheme);
  } catch {
    // Ignore
  }

  return () => {
    try {
      tg.offEvent?.('themeChanged', handleTheme);
    } catch {
      // Ignore
    }
  };
}

export function haptic(kind = 'light') {
  const tg = getTelegramWebApp();
  const feedback = tg?.HapticFeedback;
  if (!feedback) return;

  try {
    if (kind === 'success' || kind === 'warning' || kind === 'error') {
      feedback.notificationOccurred(kind);
    } else {
      feedback.impactOccurred(kind);
    }
  } catch {
    // Ignore unsupported haptic environments
  }
}

export function useTelegramBackButton(visible, onBack) {
  useEffect(() => {
    const tg = getTelegramWebApp();
    const backBtn = tg?.BackButton;
    if (!backBtn) return undefined;

    try {
      if (visible && typeof onBack === 'function') {
        backBtn.show();
        backBtn.onClick(onBack);
      } else {
        backBtn.hide();
      }
    } catch {
      // Ignore outside Telegram
    }

    return () => {
      try {
        if (typeof onBack === 'function') {
          backBtn.offClick(onBack);
        }
        backBtn.hide();
      } catch {
        // Ignore
      }
    };
  }, [visible, onBack]);
}

const VALID_TG_USERNAME = /^[A-Za-z0-9_]{5,32}$/;

export function buildTelegramProfileUrl(username) {
  if (!username || typeof username !== 'string') return null;
  const clean = username.trim().replace(/^@+/, '');
  if (!VALID_TG_USERNAME.test(clean)) return null;
  return `https://t.me/${clean}`;
}

export function openTelegramUserLink(username) {
  const url = buildTelegramProfileUrl(username);
  if (!url) return false;
  const tg = getTelegramWebApp();
  if (tg?.openTelegramLink) {
    try {
      tg.openTelegramLink(url);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export async function copyTextToClipboard(text) {
  if (!text) return false;
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  }
  return false;
}
