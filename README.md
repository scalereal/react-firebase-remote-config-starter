# React Firebase Remote Config Starter

A modern React + Vite starter project with Firebase Remote Config integration for dynamic feature management and configuration.

## Features

- **Firebase Remote Config Integration**: Seamless integration with Firebase Remote Config for dynamic configuration management
- **Feature Flags**: Toggle features remotely without deployment (dark mode, notifications, offline mode)
- **API Configuration**: Manage API endpoints and settings remotely
- **Real-time Updates**: Automatic config updates with optional component reloads
- **Type Safety**: TypeScript interfaces for configuration values
- **Environment Overrides**: Development environment variable overrides
- **Modern Stack**: React 19, Vite, TypeScript, and Firebase

## Quick Start

### Prerequisites

- Firebase project with Remote Config enabled
- Node.js 18+ installed

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-firebase-remote-config-starter
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up Firebase configuration:
   - Copy `.env.example` to `.env.local`
   - Add your Firebase configuration values

4. Start the development server:
```bash
pnpm dev
```

## Firebase Configuration

### Environment Variables

Create a `.env.local` file with your Firebase configuration:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-auth-domain
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### Firebase Setup

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Enable Remote Config in your project settings
3. Add your web app to the project
4. Copy the configuration values to your `.env.local` file

## Usage

### Basic Usage

The project provides a React hook for easy integration:

```tsx
import { useRemoteConfig } from &#39;./hooks/useRemoteConfig&#39;;

function MyComponent() {
  const { isLoading, isReady, error, getConfig } = useRemoteConfig();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const apiUrl = getConfig(&#39;api_base_url&#39;);
  const enableDarkMode = getConfig(&#39;enable_dark_mode&#39;);

  return (
    <div>
      <p>API URL: {apiUrl}</p>
      <p>Dark mode enabled: {enableDarkMode ? &#39;Yes&#39; : &#39;No&#39;}</p>
    </div>
  );
}
```

### Available Configuration Options

#### Backend Configuration
- `api_base_url`: Base URL for API requests (string)
- `api_timeout_ms`: API request timeout in milliseconds (number)

#### Feature Flags
- `enable_dark_mode`: Enable dark mode feature (boolean)
- `enable_notifications`: Enable notifications feature (boolean)
- `enable_offline_mode`: Enable offline mode feature (boolean)

### Environment Overrides

You can override specific configuration values using environment variables:

```env
VITE_OVERRIDE_API_BASE_URL=https://dev-api.example.com
VITE_OVERRIDE_ENABLE_DARK_MODE=true
```

### Development Features

- **Automatic Reload**: When `api_base_url` changes, the app automatically reloads
- **Feature Toggles**: Enable all features in development with `VITE_ENABLE_ALL_FEATURES=true`
- **Type Safety**: TypeScript interfaces ensure correct configuration usage

## Project Structure

```
src/
├── config/
│   └── defaultRemoteConfig.ts  # Default configuration and TypeScript interfaces
├── hooks/
│   └── useRemoteConfig.ts      # React hook for Remote Config
├── utils/
│   ├── firebase.ts             # Firebase initialization
│   └── remoteConfig.ts         # Remote Config utilities
└── App.tsx                     # Main application component
```

## Commands

- `pnpm dev`: Start development server
- `pnpm build`: Build for production
- `pnpm lint`: Run ESLint
- `pnpm preview`: Preview production build

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support and questions, please open an issue in the repository.