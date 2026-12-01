import Constants from 'expo-constants';
import { Share } from 'react-native';
import type { Lang } from '@/content/types';
import { translate, type StringKey } from '@/i18n';

/**
 * Sharing uses React Native's built-in Share sheet (WhatsApp, Telegram, SMS, ...),
 * so it needs no extra native module and ships over the air. Every message ends
 * with both store links so the person receiving it can install the app.
 */
const PLAY_URL = Constants.expoConfig?.android?.playStoreUrl ?? 'https://play.google.com/store/apps/details?id=com.mandirpedia';
const IOS_URL = Constants.expoConfig?.ios?.appStoreUrl ?? 'https://apps.apple.com/app/id6833113190';

export function downloadLinks(lang: Lang): string {
  return `${translate(lang, 'shareAndroid')}: ${PLAY_URL}\n${translate(lang, 'shareIos')}: ${IOS_URL}`;
}

async function open(lang: Lang, key: StringKey, vars?: Record<string, string>) {
  const message = `${translate(lang, key, vars)}\n\n${downloadLinks(lang)}`;
  try {
    await Share.share({ message, title: translate(lang, 'appName') });
  } catch {
    // The sheet was dismissed or is unavailable (e.g. some web browsers); nothing to do.
  }
}

export const shareApp = (lang: Lang) => open(lang, 'shareAppMsg');
export const shareDeity = (lang: Lang, deity: string) => open(lang, 'shareDeityMsg', { deity });
export const shareEntry = (lang: Lang, title: string) => open(lang, 'shareEntryMsg', { title });
export const shareYantra = (lang: Lang, title: string) => open(lang, 'shareYantraMsg', { title });
