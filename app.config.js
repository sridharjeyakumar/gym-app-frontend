const ENV_API_URLS = {
  development: 'http://localhost:5000/api',
  production: 'https://api.yourdomain.com/api',
};

const appEnv = process.env.APP_ENV || 'development';

export default ({ config }) => ({
  ...config,
  name: 'endurance-ui',
  slug: 'endurance-ui',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'dark',
  ios: {
    supportsTablet: true,
  },
  android: {
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
  },
  web: {
    favicon: './assets/favicon.png',
  },
  plugins: [
    'expo-font',
    [
      'expo-image-picker',
      {
        photosPermission: 'Allow access to your photos to attach an exercise image.',
      },
    ],
  ],
  extra: {
    apiUrl: process.env.EXPO_PUBLIC_API_URL || ENV_API_URLS[appEnv],
  },
});
