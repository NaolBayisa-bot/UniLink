import { useTelegram } from '../app/providers/telegram-provider.jsx';

/**
 * Hook for Telegram WebApp bridge features.
 */
export function useTelegramBridge() {
  return useTelegram();
}
