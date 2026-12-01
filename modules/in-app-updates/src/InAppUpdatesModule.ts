import { NativeModule, requireOptionalNativeModule } from 'expo';

export type PlayUpdateInfo = {
  available: boolean;
  inProgress: boolean;
  versionCode: number;
  immediateAllowed: boolean;
  flexibleAllowed: boolean;
  /** Days since Play learned of the update; null if unknown. */
  stalenessDays: number | null;
  /** 0 to 5, set per release in the Play Developer API. */
  priority: number;
  installStatus: number;
};

/** Values of com.google.android.play.core.install.model.InstallStatus. */
export const InstallStatus = { UNKNOWN: 0, PENDING: 1, DOWNLOADING: 2, INSTALLING: 3, INSTALLED: 4, FAILED: 5, CANCELED: 6, DOWNLOADED: 11 } as const;

type Events = {
  onStatusChange(e: { status: number; bytesDownloaded: number; totalBytesToDownload: number }): void;
};

declare class InAppUpdatesModule extends NativeModule<Events> {
  checkAsync(): Promise<PlayUpdateInfo>;
  /** Resolves -1 (accepted), 0 (declined) or 1 (failed). */
  startAsync(immediate: boolean): Promise<number>;
  completeAsync(): Promise<void>;
}

/** Android builds only. Null on iOS, web, Expo Go and binaries built before this module existed. */
export default requireOptionalNativeModule<InAppUpdatesModule>('InAppUpdates');
