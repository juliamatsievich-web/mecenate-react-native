import { StyleSheet, View } from 'react-native';

import { theme } from '@/shared/theme/theme';

const SkeletonCard = () => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatar} />
        <View style={styles.author} />
      </View>
      <View style={styles.cover} />
      <View style={styles.textBlock}>
        <View style={styles.title} />
        <View style={styles.text} />
      </View>
      <View style={styles.metaRow}>
        <View style={styles.metaPill} />
        <View style={styles.metaPill} />
      </View>
    </View>
  );
};

export const FeedSkeleton = () => {
  return (
    <View style={styles.list}>
      <SkeletonCard />
      <SkeletonCard />
    </View>
  );
};

const styles = StyleSheet.create({
  author: {
    backgroundColor: theme.colors.skeleton,
    borderRadius: theme.radius.pill,
    height: 20,
    width: 120,
  },
  avatar: {
    backgroundColor: theme.colors.skeleton,
    borderRadius: theme.radius.pill,
    height: 40,
    width: 40,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
  },
  cover: {
    backgroundColor: theme.colors.skeleton,
    height: 393,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
  },
  list: {
    gap: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
  },
  metaPill: {
    backgroundColor: theme.colors.skeleton,
    borderRadius: theme.radius.pill,
    height: 36,
    width: 64,
  },
  metaRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  text: {
    backgroundColor: theme.colors.skeleton,
    borderRadius: theme.radius.pill,
    height: 20,
    width: '100%',
  },
  textBlock: {
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
  },
  title: {
    backgroundColor: theme.colors.skeleton,
    borderRadius: theme.radius.pill,
    height: 26,
    width: 164,
  },
});
