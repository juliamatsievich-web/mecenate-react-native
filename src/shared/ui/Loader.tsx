import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { theme } from '@/shared/theme/theme';

interface LoaderProps {
  fullScreen?: boolean;
  testID?: string;
}

export const Loader = ({ fullScreen, testID }: LoaderProps) => {
  return (
    <View style={fullScreen ? styles.fullScreen : styles.inline} testID={testID}>
      <ActivityIndicator color={theme.colors.primary} size="small" />
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreen: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  inline: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.lg,
  },
});
