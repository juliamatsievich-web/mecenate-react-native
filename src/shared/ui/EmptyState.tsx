import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { designAssets } from '@/shared/config/designAssets';
import { theme } from '@/shared/theme/theme';
import { Button } from '@/shared/ui/Button';
import { Text } from '@/shared/ui/Text';

interface EmptyStateProps {
  title: string;
  buttonLabel?: string;
  onAction?: () => void;
}

export const EmptyState = ({ title, buttonLabel, onAction }: EmptyStateProps) => {
  return (
    <View style={styles.card}>
      <Image contentFit="contain" source={{ uri: designAssets.illustrations.empty }} style={styles.illustration} />
      <Text style={styles.title} testID="empty-title" variant="title">
        {title}
      </Text>
      {buttonLabel && onAction ? (
        <Button onPress={onAction} style={styles.button}>
          {buttonLabel}
        </Button>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    flex: 1,
    gap: theme.spacing.lg,
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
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
