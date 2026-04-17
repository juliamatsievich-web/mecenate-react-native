import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { theme } from '@/shared/theme/theme';
import { Button } from '@/shared/ui/Button';
import { Text } from '@/shared/ui/Text';

interface ErrorStateProps {
  title: string;
  buttonLabel: string;
  onRetry: () => void;
  compact?: boolean;
}

export const ErrorState = ({ title, buttonLabel, onRetry, compact }: ErrorStateProps) => {
  return (
    <View style={[styles.card, compact ? styles.compactCard : styles.fullScreenCard]}>
      <Image
        contentFit="contain"
        source={require('../../../assets/images/error_connetcion.png')}
        style={styles.illustration}
      />
      <Text style={styles.title} testID="error-title" variant="title">
        {title}
      </Text>
      <Button onPress={onRetry} style={styles.button} testID="retry-button">
        {buttonLabel}
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    gap: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  compactCard: {
    width: '100%',
  },
  fullScreenCard: {
    marginTop: theme.spacing.xxl,
  },
  illustration: {
    height: 112,
    width: 112,
  },
  title: {
    textAlign: 'center',
    width: '100%',
  },
  button: {
    alignSelf: 'stretch',
  },
});
