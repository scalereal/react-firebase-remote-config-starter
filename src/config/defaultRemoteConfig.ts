// this is used for getting better type safety and cases where remoteConfig fails to load

export interface RemoteConfigValues {
  // Backend Configuration
  api_base_url: string;
  api_timeout_ms: number;

  // Feature Flags
  enable_dark_mode: boolean;
  enable_notifications: boolean;
  enable_offline_mode: boolean;

  // feel free to customize and add your own default configs
}

export type RemoteConfigKey = keyof RemoteConfigValues;

export const DEFAULT_REMOTE_CONFIG: RemoteConfigValues = {
  // Backend Configuration
  api_base_url: import.meta.env.VITE_API_BASE_URL || "",
  api_timeout_ms: 30000,

  // Feature Flags
  enable_dark_mode: true,
  enable_notifications: true,
  enable_offline_mode: false,
};
