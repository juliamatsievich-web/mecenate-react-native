import { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { theme } from '@/shared/theme/theme';
import { CommentIcon } from '@/shared/ui/icons/CommentIcon';
import { HeartIcon } from '@/shared/ui/icons/HeartIcon';
import { Text } from '@/shared/ui';

interface MetaPillProps {
  icon?: ReactNode;
  count: number;
  active?: boolean;
}

const MetaPill = ({ active, count, icon }: MetaPillProps) => {
  return (
    <View style={[styles.pill, active && styles.activePill]}>
      {icon ?? null}
      <Text color={active ? 'accentSoft' : 'textSecondary'} variant="meta">
        {count}
      </Text>
    </View>
  );
};

interface PostMetaProps {
  likesCount: number;
  commentsCount: number;
  liked?: boolean;
  onLikePress?: () => void;
  likePending?: boolean;
}

export const PostMeta = ({ commentsCount, liked, likesCount, onLikePress, likePending }: PostMetaProps) => {
  return (
    <View style={styles.container}>
      <Pressable disabled={!onLikePress || likePending} onPress={onLikePress} testID="like-button">
        <MetaPill
          active={liked}
          count={likesCount}
          icon={<HeartIcon color={liked ? theme.colors.accentSoft : theme.colors.textSecondary} filled={!!liked} />}
        />
      </Pressable>
      <MetaPill count={commentsCount} icon={<CommentIcon />} />
    </View>
  );
};

const styles = StyleSheet.create({
  activePill: {
    backgroundColor: theme.colors.accent,
  },
  container: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  icon: {
    height: 24,
    width: 24,
  },
  pill: {
    alignItems: 'center',
    backgroundColor: theme.colors.divider,
    borderRadius: theme.radius.pill,
    flexDirection: 'row',
    gap: theme.spacing.xxs,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
});
