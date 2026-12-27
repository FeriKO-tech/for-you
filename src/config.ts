/**
 * ============================================================================
 * ПЕРСОНАЛИЗАЦИЯ ОТКРЫТКИ (меняется за 10 секунд)
 * ============================================================================
 * Имя также можно переопределить через URL: ?name=Алина
 */
export const CONFIG = {
  /** Имя получателя (Лиза -> нежное обращение «кисуля») */
  recipientName: 'кисуля',

  /** Приветственная строка на экране входа ({name} подставляется автоматически) */
  introGreetingTemplate: 'Кое-что важное для тебя, {name}',

  /** Подпись под светящимся кольцом на экране входа */
  unlockHint: 'Удерживай, чтобы открыть',

  /** Длительность удержания для открытия (в миллисекундах) */
  holdDurationMs: 1200,

  /** Посвящение над письмом в Акте 3 */
  letterDedicationTemplate: 'Для тебя, {name}',

  /** Финальное личное признание (Акт 3, появляется построчно) */
  confessionLines: [
    'На любом языке мира это звучит одинаково.',
    'Ты — лучшее, что со мной случилось.',
    'Я тебя люблю.',
  ],

  /** Через сколько секунд после сборки сердца плавно предложить/открыть Акт 3 */
  autoClimaxDelayMs: 7600,
} as const;

export type ScriptKind =
  | 'serif'
  | 'sans'
  | 'jp'
  | 'kr'
  | 'sc'
  | 'thai'
  | 'devanagari'
  | 'arabic';

export interface LovePhrase {
  text: string;
  lang: string;
  script: ScriptKind;
  italic?: boolean;
}

/**
 * Получает актуальное имя получателя: из ?name=... или из CONFIG.recipientName
 */
export function getRecipientName(): string {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('name')?.trim();
    if (raw && raw.length > 0) {
      return raw.slice(0, 40);
    }
  }
  return CONFIG.recipientName;
}

export function formatWithName(template: string, name: string): string {
  return template.replace('{name}', name);
}

/**
 * 36 языков мира для объёмного облака кинетической 3D-типографики
 */
export const LOVE_PHRASES: readonly LovePhrase[] = [
  { text: 'Я тебя люблю', lang: 'Русский', script: 'serif', italic: true },
  { text: 'I love you', lang: 'English', script: 'serif', italic: true },
  { text: '愛してる', lang: '日本語', script: 'jp' },
  { text: 'Je t’aime', lang: 'Français', script: 'serif', italic: true },
  { text: '사랑해', lang: '한국어', script: 'kr' },
  { text: 'Σ’ αγαπώ', lang: 'Ελληνικά', script: 'sans' },
  { text: '我爱你', lang: '中文', script: 'sc' },
  { text: 'Я тебе кохаю', lang: 'Українська', script: 'serif', italic: true },
  { text: 'أحبك', lang: 'العربية', script: 'arabic' },
  { text: 'Te quiero', lang: 'Español', script: 'serif', italic: true },
  { text: 'ฉันรักเธอ', lang: 'ไทย', script: 'thai' },
  { text: 'Ti amo', lang: 'Italiano', script: 'serif', italic: true },
  { text: 'मैं तुमसे प्यार करता हूँ', lang: 'हिन्दी', script: 'devanagari' },
  { text: 'Ich liebe dich', lang: 'Deutsch', script: 'serif' },
  { text: 'Eu te amo', lang: 'Português', script: 'serif', italic: true },
  { text: 'Seni seviyorum', lang: 'Türkçe', script: 'sans' },
  { text: 'Kocham cię', lang: 'Polski', script: 'sans' },
  { text: 'Anh yêu em', lang: 'Tiếng Việt', script: 'sans' },
  { text: 'Jag älskar dig', lang: 'Svenska', script: 'serif' },
  { text: 'Ik hou van jou', lang: 'Nederlands', script: 'serif' },
  { text: 'Jeg elsker deg', lang: 'Norsk', script: 'serif' },
  { text: 'Jeg elsker dig', lang: 'Dansk', script: 'serif' },
  { text: 'Minä rakastan sinua', lang: 'Suomi', script: 'sans' },
  { text: 'Miluji tě', lang: 'Čeština', script: 'sans' },
  { text: 'Te iubesc', lang: 'Română', script: 'serif', italic: true },
  { text: 'Szeretlek', lang: 'Magyar', script: 'serif', italic: true },
  { text: 'Volim te', lang: 'Hrvatski', script: 'serif' },
  { text: 'Aku cinta kamu', lang: 'Indonesia', script: 'sans' },
  { text: 'Mahal kita', lang: 'Filipino', script: 'serif', italic: true },
  { text: 'Nakupenda', lang: 'Kiswahili', script: 'sans' },
  { text: 'Aloha au iā ‘oe', lang: 'Hawai‘i', script: 'sans' },
  { text: 'Ég elska þig', lang: 'Íslenska', script: 'sans' },
  { text: 'Tá grá agam duit', lang: 'Gaeilge', script: 'serif' },
  { text: 'T’estimo', lang: 'Català', script: 'serif', italic: true },
  { text: 'Ma armastan sind', lang: 'Eesti', script: 'sans' },
  { text: 'Te amo', lang: 'Latina', script: 'serif', italic: true },
];
