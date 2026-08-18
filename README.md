# React Firebase Remote Config Starter

A modern React + Vite starter with Firebase Remote Config wired in from the first `pnpm dev` — flip feature flags, change API endpoints, and target environments remotely without redeploying your app.

> The config keys shipped in this starter (`api_base_url`, `enable_dark_mode`, etc.) are **samples** — edit or replace them with whatever your app needs. See [Adding Your Own Config Key](#adding-your-own-config-key).

## Features

- **Type-safe Remote Config** — every config key is typed in one place; `getConfig()` gives you full autocomplete and compile-time safety
- **Feature flags** — toggle features remotely from the Firebase console
- **Real-time updates** — config changes stream in automatically via `onConfigUpdate`, no polling or app restart needed
- **Smart reloads** — when `api_base_url` changes, the app reloads itself so the new endpoint is picked up everywhere
- **Environment targeting** — `VITE_APP_ENV` is sent as a custom signal for per-environment values in Firebase
- **Build-time overrides** — override any config value locally with `VITE_OVERRIDE_*` env vars
- **Graceful fallback** — no Firebase credentials? The app still runs on local defaults instead of crashing
- **Modern stack** — React 19, Vite 7, strict TypeScript, ESLint, React Compiler

## Quick Start

```bash
git clone <repository-url>
cd react-firebase-remote-config-starter
pnpm install
cp .env.example .env.local   # then fill in your Firebase values
pnpm dev
```

No Firebase values? The app still runs on the local defaults from `src/config/defaultRemoteConfig.ts`.

## Firebase Setup

1. **Create a project** at [console.firebase.google.com](https://console.firebase.google.com) (free Spark plan is enough — no billing, no auth needed).
2. **Register a Web app**: Project settings → *Your apps* → `</>` icon.
3. **Copy the config values** into `.env.local`:

   ```env
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   ```

   These are public client identifiers — safe to ship in a frontend bundle.

4. **Create Remote Config parameters** in the console whose names exactly match your app's keys, with matching types (string / number / boolean), then **publish**.

   > **These keys are just samples** — the five shipped keys only exist so the starter works out of the box. Create them to try Remote Config quickly, or replace them with your own (see [below](#adding-your-own-config-key)). Unused console parameters are simply ignored.

| Key | Type | Default | Description |
|---|---|---|---|
| `api_base_url` | `string` | `VITE_API_BASE_URL` env var, or `""` | Base URL for API requests |
| `api_timeout_ms` | `number` | `30000` | API request timeout in milliseconds |
| `enable_dark_mode` | `boolean` | `true` | Dark mode feature flag |
| `enable_notifications` | `boolean` | `true` | Notifications feature flag |
| `enable_offline_mode` | `boolean` | `false` | Offline mode feature flag |

## Usage

The `useRemoteConfig` hook is already wired up once at the root in `App.tsx` — keep that call, and use the hook in any component that reads config:

```tsx
import { useRemoteConfig } from './hooks/useRemoteConfig';

function MyComponent() {
  const { isLoading, error, getConfig } = useRemoteConfig();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const apiUrl = getConfig('api_base_url');
  const enableDarkMode = getConfig('enable_dark_mode');

  return (
    <div>
      <p>API URL: {apiUrl}</p>
      <p>Dark mode: {enableDarkMode ? 'on' : 'off'}</p>
    </div>
  );
}
```

The hook also returns `isReady` and `refetch()`. Pass `{ listenForUpdates: false }` to disable the real-time listener for that component. A second argument sets a fallback default: `getConfig('api_timeout_ms', 5000)`.

`getConfig()` never blocks — before the first fetch completes it returns local defaults. It also works outside React: import `getConfig`, `fetchRemoteConfig`, or `subscribeToConfigUpdates` from `src/utils/remoteConfig.ts`.

## Environment Overrides (build-time)

`VITE_*` vars are baked into the bundle at build time — restart the dev server after editing them.

```env
# Override a specific key (uppercased key name)
VITE_OVERRIDE_API_BASE_URL=https://dev-api.example.com
VITE_OVERRIDE_ENABLE_DARK_MODE=false

# Force every enable_* boolean flag to true (dev convenience)
VITE_ENABLE_ALL_FEATURES=true
```

Value precedence for `getConfig()`:

1. `VITE_ENABLE_ALL_FEATURES` (boolean `enable_*` keys only)
2. `VITE_OVERRIDE_<KEY>`
3. Remote Config value from the server
4. Local default from `defaultRemoteConfig.ts`

## Real-Time Updates

- Changes published in the console stream in automatically — components get fresh values without a reload.
- **Special case:** if `api_base_url` changed, the app does a full `window.location.reload()` after ~1s so the new endpoint is picked up everywhere.
- Opt out per-component with `useRemoteConfig({ listenForUpdates: false })`.

## Adding Your Own Config Key

The same three steps apply whether you're adding, renaming, or replacing a key — removing one just means deleting it from all three places. Example, adding `maintenance_mode`:

1. **Type + default** in `src/config/defaultRemoteConfig.ts`:
   ```ts
   maintenance_mode: boolean;       // in RemoteConfigValues
   maintenance_mode: false,         // in DEFAULT_REMOTE_CONFIG
   ```
2. **Override entry** in the `ENV_OVERRIDES` map in `src/utils/remoteConfig.ts` (required for `VITE_OVERRIDE_MAINTENANCE_MODE` to work):
   ```ts
   maintenance_mode: import.meta.env.VITE_OVERRIDE_MAINTENANCE_MODE,
   ```
3. **Parameter** in the Firebase console (name `maintenance_mode`, type Boolean) → publish.

Array values work too — declare e.g. `featured_items: string[]` and set a JSON value in the console; parsing is handled for you.

## Project Structure

```
src/
├── config/
│   └── defaultRemoteConfig.ts   # Config keys, types, and local defaults
├── hooks/
│   └── useRemoteConfig.ts       # React hook: fetch, listen, read config
├── utils/
│   ├── firebase.ts              # Firebase app init + env validation
│   └── remoteConfig.ts          # Fetch/read/override/realtime logic
├── App.tsx                      # Demo app; wires up the root config listener
└── main.tsx                     # Entry point
```

## Troubleshooting

- **Values are stale** — fetched config is cached for 12 hours by default; real-time changes still stream in immediately. For always-fresh fetches in dev: `remoteConfig.settings.minimumFetchIntervalMillis = 0` in `src/utils/remoteConfig.ts`.
- **`VITE_OVERRIDE_*` not applying** — restart the dev server; env vars are baked at build time.
- **Defaults despite published values** — console parameter names must exactly match (case-sensitive), and types must match.
- **429 throttling errors** — you're fetching too often; don't call `refetch()` in a loop.
- **"Missing Firebase environment variables" warning** — fill in `VITE_FIREBASE_*` in `.env.local`. The app still runs on local defaults.

## Commands

| Command | Description |
|---|---|
| `pnpm dev` | Start the dev server |
| `pnpm build` | Type-check and build for production |
| `pnpm lint` | Run ESLint |
| `pnpm preview` | Preview the production build |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes, run `pnpm lint && pnpm build` to verify
4. Submit a pull request

## License

[MIT](LICENSE)
