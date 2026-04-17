import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { AppThemeProvider } from '@/core/providers/ThemeProvider';
import { QueryProvider } from '@/core/providers/QueryProvider';
import { StoreProvider } from '@/core/providers/StoreProvider';

const RootLayout = () => {
  return (
    <StoreProvider>
      <QueryProvider>
        <AppThemeProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
          </Stack>
          <StatusBar style="dark" />
        </AppThemeProvider>
      </QueryProvider>
    </StoreProvider>
  );
};

export default RootLayout;
