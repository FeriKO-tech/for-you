export type HapticKind = 'light' | 'medium' | 'heavy' | 'soft' | 'rigid' | 'success';

interface TelegramHapticFeedback {
  impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
  notificationOccurred: (type: 'error' | 'success' | 'warning') => void;
  selectionChanged: () => void;
}

interface TelegramWebApp {
  initData?: string;
  platform?: string;
  version?: string;
  isExpanded?: boolean;
  viewportStableHeight?: number;
  HapticFeedback?: TelegramHapticFeedback;
  ready: () => void;
  expand: () => void;
  disableVerticalSwipes?: () => void;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  setBottomBarColor?: (color: string) => void;
  onEvent?: (eventType: string, callback: () => void) => void;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp?: TelegramWebApp;
    };
  }
}

let isTelegramEnv = false;

export function initTelegramMiniApp(onViewportChange?: () => void): void {
  const tg = window.Telegram?.WebApp;
  if (!tg) return;

  const hasTelegramContext = Boolean(
    (tg.initData && tg.initData.length > 0) ||
      (tg.platform && tg.platform !== 'unknown')
  );

  isTelegramEnv = hasTelegramContext;

  try {
    tg.ready();
    tg.expand();
    tg.disableVerticalSwipes?.();

    if (hasTelegramContext) {
      tg.setHeaderColor?.('#060208');
      tg.setBackgroundColor?.('#060208');
      tg.setBottomBarColor?.('#060208');
    }

    if (onViewportChange && tg.onEvent) {
      tg.onEvent('viewportChanged', onViewportChange);
    }
  } catch {
    // Safe fallback outside Telegram WebView
  }
}

export function triggerHaptic(kind: HapticKind = 'light'): void {
  const tg = window.Telegram?.WebApp;

  if (isTelegramEnv && tg?.HapticFeedback) {
    try {
      if (kind === 'success') {
        tg.HapticFeedback.notificationOccurred('success');
      } else {
        tg.HapticFeedback.impactOccurred(kind);
      }
      return;
    } catch {
      // Fallback to navigator.vibrate below
    }
  }

  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      switch (kind) {
        case 'soft':
        case 'light':
          navigator.vibrate(10);
          break;
        case 'medium':
          navigator.vibrate(18);
          break;
        case 'rigid':
        case 'heavy':
          navigator.vibrate(28);
          break;
        case 'success':
          navigator.vibrate([16, 40, 26]);
          break;
      }
    } catch {
      // Ignore if blocked or unsupported
    }
  }
}
