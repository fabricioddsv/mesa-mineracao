import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.seuprojeto.mesa',
  appName: 'Monitor Graviométrico',
  webDir: 'out',
  server: {
    androidScheme: 'https'
  }
};

export default config;
