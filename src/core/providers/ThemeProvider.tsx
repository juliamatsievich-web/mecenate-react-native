import { Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold, useFonts } from '@expo-google-fonts/manrope';
import * as SystemUI from 'expo-system-ui';
import { PropsWithChildren, createContext, useContext, useEffect } from 'react';

import { theme, AppTheme } from '@/shared/theme/theme';

const ThemeContext = createContext<AppTheme>(theme);

export const AppThemeProvider = ({ children }: PropsWithChildren) => {
  const [fontsLoaded] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
  });

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(theme.colors.background).catch(() => undefined);
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

export const useAppTheme = () => useContext(ThemeContext);
