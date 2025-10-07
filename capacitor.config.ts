import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  appName: 'HHPL Auction Maestro',
  webDir: 'out',
  server: {
    androidScheme: 'https',
  },
};

export default config;
