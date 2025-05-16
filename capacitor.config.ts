
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.ca3be7b480e2476f8f582423420aaf1c',
  appName: 'med-flow-secure',
  webDir: 'dist',
  server: {
    url: "https://ca3be7b4-80e2-476f-8f58-2423420aaf1c.lovableproject.com?forceHideBadge=true",
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#FFFFFF",
      showSpinner: true,
      spinnerColor: "#8B5CF6"
    }
  },
  android: {
    javaVersion: "22" // Updated from default JDK 17 to JDK 22
  }
};

export default config;
