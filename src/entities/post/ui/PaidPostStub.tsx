import { StyleSheet, View } from 'react-native';

import { theme } from '@/shared/theme/theme';
import { DollarIcon } from '@/shared/ui/icons/DollarIcon';
import { Button, Text } from '@/shared/ui';

export const PaidPostStub = () => {
  return (
    <View style={styles.overlay}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <DollarIcon />
        </View>
        <Text color="textOnPrimary" style={styles.message} variant="bodyStrong">
          Контент скрыт пользователем.{'\n'}Доступ откроется после доната
        </Text>
        <Button style={styles.button}>Отправить донат</Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 239,
  },
  content: {
    alignItems: 'center',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  iconContainer: {
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.sm,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  message: {
    textAlign: 'center',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.56)',
    justifyContent: 'center',
    padding: theme.spacing.lg,
  },
});
