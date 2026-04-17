import { memo, useCallback, useState } from 'react';
import { Image } from 'expo-image';
import { Pressable, StyleSheet, View } from 'react-native';

import { AuthorRow } from '@/entities/author/ui/AuthorRow';
import { Post } from '@/entities/post/model/post.types';
import { PaidPostStub } from '@/entities/post/ui/PaidPostStub';
import { PostMeta } from '@/entities/post/ui/PostMeta';
import { theme } from '@/shared/theme/theme';
import { Text } from '@/shared/ui';

interface PostCardProps {
  post: Post;
  onToggleLike?: (postId: string) => void;
  isLikePending?: boolean;
}

const PostCardComponent = ({ post, onToggleLike, isLikePending }: PostCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const coverBlurRadius = post.isLocked ? 16 : 0;
  const handleShowMore = useCallback(() => {
    setIsExpanded(true);
  }, []);
  const handleLikePress = useCallback(() => {
    onToggleLike?.(post.id);
  }, [onToggleLike, post.id]);

  return (
    <View style={styles.card} testID={`post-card-${post.id}`}>
      <View style={styles.authorRow}>
        <AuthorRow author={post.author} />
      </View>

      <View style={styles.mediaBlock}>
        {post.coverUrl ? (
          <Image blurRadius={coverBlurRadius} contentFit="cover" source={{ uri: post.coverUrl }} style={styles.cover} />
        ) : (
          <View style={styles.coverPlaceholder} />
        )}

        {post.isLocked ? <PaidPostStub /> : null}
      </View>

      <View style={styles.content}>
        {post.title ? <Text variant="title">{post.title}</Text> : null}

        {post.isLocked ? (
          <View style={styles.lockedContent}>
            <View style={styles.lockedLineLarge} />
            <View style={styles.lockedLineSmall} />
          </View>
        ) : (
          <View style={styles.previewBlock}>
            <Text numberOfLines={isExpanded ? undefined : 2} variant="body">
              {post.previewText}
            </Text>
            {post.hasMorePreview && !isExpanded ? (
              <Pressable onPress={handleShowMore} testID={`show-more-${post.id}`}>
                <Text color="primary" style={styles.link} variant="body">
                  Показать еще
                </Text>
              </Pressable>
            ) : null}
          </View>
        )}
      </View>

      <View style={styles.meta}>
        <PostMeta
          commentsCount={post.commentsCount}
          likePending={isLikePending}
          liked={post.isLiked}
          likesCount={post.likesCount}
          onLikePress={onToggleLike ? handleLikePress : undefined}
        />
      </View>
    </View>
  );
};

export const PostCard = memo(
  PostCardComponent,
  (prevProps, nextProps) =>
    prevProps.post === nextProps.post &&
    prevProps.onToggleLike === nextProps.onToggleLike &&
    prevProps.isLikePending === nextProps.isLikePending,
);

const styles = StyleSheet.create({
  authorRow: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
  },
  content: {
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
  },
  cover: {
    height: 393,
    width: '100%',
  },
  coverPlaceholder: {
    backgroundColor: theme.colors.skeleton,
    height: 393,
    width: '100%',
  },
  link: {
    alignSelf: 'flex-end',
  },
  lockedContent: {
    gap: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
  },
  lockedLineLarge: {
    backgroundColor: theme.colors.skeleton,
    borderRadius: theme.radius.pill,
    height: 26,
    width: 164,
  },
  lockedLineSmall: {
    backgroundColor: theme.colors.skeleton,
    borderRadius: theme.radius.pill,
    height: 40,
    width: '100%',
  },
  mediaBlock: {
    marginTop: theme.spacing.lg,
    position: 'relative',
  },
  meta: {
    paddingBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  previewBlock: {
    gap: theme.spacing.xxs,
  },
});
