import { memo, useCallback, useMemo } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';

import { Post } from '@/entities/post/model/post.types';
import { PostCard } from '@/entities/post/ui/PostCard';
import { theme } from '@/shared/theme/theme';
import { Loader } from '@/shared/ui';

interface FeedListProps {
  posts: Post[];
  refreshing: boolean;
  onRefresh: () => void;
  onEndReached: () => void;
  onToggleLike: (postId: string) => void;
  isFetchingNextPage: boolean;
  pendingLikePostIds: ReadonlySet<string>;
}

const FeedListComponent = ({
  posts,
  refreshing,
  onRefresh,
  onEndReached,
  onToggleLike,
  isFetchingNextPage,
  pendingLikePostIds,
}: FeedListProps) => {
  const keyExtractor = useCallback((item: Post) => item.id, []);
  const renderItem = useCallback(
    ({ item }: { item: Post }) => (
      <PostCard
        isLikePending={pendingLikePostIds.has(item.id)}
        onToggleLike={onToggleLike}
        post={item}
      />
    ),
    [onToggleLike, pendingLikePostIds],
  );
  const refreshControl = useMemo(
    () => (
      <RefreshControl
        colors={[theme.colors.primary]}
        progressBackgroundColor={theme.colors.surface}
        refreshing={refreshing}
        tintColor={theme.colors.primary}
        onRefresh={onRefresh}
      />
    ),
    [onRefresh, refreshing],
  );
  const listFooterComponent = useMemo(
    () =>
      isFetchingNextPage ? (
        <View style={styles.footer}>
          <Loader />
        </View>
      ) : null,
    [isFetchingNextPage],
  );

  return (
    <FlatList
      contentContainerStyle={styles.contentContainer}
      data={posts}
      keyExtractor={keyExtractor}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.4}
      testID="feed-list"
      refreshControl={refreshControl}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
      ListFooterComponent={listFooterComponent}
    />
  );
};

export const FeedList = memo(FeedListComponent);

const styles = StyleSheet.create({
  contentContainer: {
    gap: theme.spacing.lg,
    paddingBottom: theme.spacing.xxxl,
  },
  footer: {
    paddingTop: theme.spacing.sm,
  },
});
