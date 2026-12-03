import { createContext, useContext, useEffect, useState } from 'react';
import {
  initTelegramApp,
  getInitialColorScheme,
  useTelegramBackButton,
  haptic,
} from '../../lib/telegram.js';

const TelegramContext = createContext(null);

export function TelegramProvider({ children }) {
  const [colorScheme, setColorScheme] = useState(() => getInitialColorScheme());
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const cleanup = initTelegramApp((nextScheme) => {
      setColorScheme(nextScheme);
    });
    setIsReady(true);
    return cleanup;
  }, []);

  // Sync theme class on the document element for Tailwind dark variant.
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', colorScheme === 'dark');
    }
  }, [colorScheme]);

  const value = { colorScheme, isReady, haptic, useTelegramBackButton };
  return <TelegramContext.Provider value={value}>{children}</TelegramContext.Provider>;
}

export function useTelegram() {
  const ctx = useContext(TelegramContext);
  if (!ctx) throw new Error('useTelegram must be used within a TelegramProvider');
  return ctx;
}
