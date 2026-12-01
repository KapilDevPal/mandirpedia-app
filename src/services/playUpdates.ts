import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useRef } from 'react';
import { Alert, AppState, Platform } from 'react-native';
import { translate } from '@/i18n';
import { useStore } from '@/state/store';
import InAppUpdates, { InstallStatus } from '../../modules/in-app-updates/src/InAppUpdatesModule';

/**
 * Google Play In-App Updates (Android, Play installs only).
 *
 * - On launch and whenever the app returns to the foreground, ask Play whether a
 *   newer version is published.
 * - Normal releases: Play's flexible prompt ("Update available"). The download runs
 *   in the background; when it finishes we offer "Restart now".
 * - Urgent releases (in-app update priority 4-5 in Play, or 7+ days old): Play's
 *   immediate, full-screen update.
 * - If the person declines, we wait 2 days before asking again.
 *
 * Over-the-air JS updates (expo-updates) are separate; see services/updates.tsx.
 */
const DECLINED_KEY = 'playUpdate.declinedAt';
const ASK_AGAIN_MS = 2 * 24 * 60 * 60 * 1000;
const URGENT_PRIORITY = 4;
const URGENT_STALENESS_DAYS = 7;

export function usePlayInAppUpdates() {
  const busy = useRef(false);
  const restartOffered = useRef(false);

  useEffect(() => {
    if (Platform.OS !== 'android' || !InAppUpdates || __DEV__) return;
    const mod = InAppUpdates;
    const t = (k: Parameters<typeof translate>[1]) => translate(useStore.getState().settings.language, k);

    const offerRestart = () => {
      if (restartOffered.current) return;
      restartOffered.current = true;
      Alert.alert(t('playUpdateReadyTitle'), t('playUpdateReadyMsg'), [
        { text: t('later'), style: 'cancel', onPress: () => (restartOffered.current = false) },
        { text: t('restartToUpdate'), onPress: () => mod.completeAsync().catch(() => {}) },
      ]);
    };

    const check = async () => {
      if (busy.current) return;
      busy.current = true;
      try {
        const info = await mod.checkAsync();
        if (info.installStatus === InstallStatus.DOWNLOADED) return offerRestart();
        // An immediate update was interrupted (app closed mid-install): resume it.
        if (info.inProgress) {
          await mod.startAsync(true);
          return;
        }
        if (!info.available) return;

        const urgent = info.priority >= URGENT_PRIORITY || (info.stalenessDays ?? 0) >= URGENT_STALENESS_DAYS;
        if (urgent && info.immediateAllowed) {
          await mod.startAsync(true);
          return;
        }
        if (!info.flexibleAllowed) return;
        const declinedAt = Number((await AsyncStorage.getItem(DECLINED_KEY)) ?? 0);
        if (Date.now() - declinedAt < ASK_AGAIN_MS) return;
        const result = await mod.startAsync(false);
        if (result === 0) await AsyncStorage.setItem(DECLINED_KEY, String(Date.now()));
      } catch {
        // Not installed from Play, offline, or Play services missing: nothing to do.
      } finally {
        busy.current = false;
      }
    };

    const statusSub = mod.addListener('onStatusChange', (e) => {
      if (e.status === InstallStatus.DOWNLOADED) offerRestart();
    });
    const appSub = AppState.addEventListener('change', (s) => {
      if (s === 'active') check();
    });
    check();
    return () => {
      statusSub.remove();
      appSub.remove();
    };
  }, []);
}
