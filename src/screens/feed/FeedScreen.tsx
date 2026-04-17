import { useCallback, useRef, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useRootStore } from '@/core/providers/StoreProvider';
import { useFeedInfiniteQuery } from '@/features/feed/model/useFeedInfiniteQuery';
import { useToggleLikeMutation } from '@/features/feed/model/useToggleLikeMutation';
import { FeedEmptyView } from '@/features/feed/ui/FeedEmptyView';
import { FeedErrorView } from '@/features/feed/ui/FeedErrorView';
import { FeedList } from '@/features/feed/ui/FeedList';
import { FeedSkeleton } from '@/features/feed/ui/FeedSkeleton';
import { theme } from '@/shared/theme/theme';

export const FeedScreen = observer(() => {
  const { feedUiStore, sessionStore } = useRootStore();
  const pendingLikePostIdsRef = useRef<Set<string>>(new Set());
  const [pendingLikePostIds, setPendingLikePostIds] = useState<Set<string>>(new Set());
  const feedQuery = useFeedInfiniteQuery({
    token: sessionStore.authToken,
    simulateError: feedUiStore.simulateError,
    tierFilter: feedUiStore.tierFilter,
  });
  const toggleLikeMutation = useToggleLikeMutation({
    token: sessionStore.authToken,
    simulateError: feedUiStore.simulateError,
    tierFilter: feedUiStore.tierFilter,
  });
  const {
    data,
    isLoading,
    isError,
    isRefetching,
    isSuccess,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    fetchNextPage,
  } = feedQuery;

  const posts = data ?? [];
  const hasPosts = posts.length > 0;
  const isInitialLoading = isLoading && !hasPosts;
  const isInitialError = isError && !hasPosts;
  const isRefreshing = isRefetching && hasPosts;
  const isEmpty = isSuccess && !hasPosts;

  const handleRefresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const handleToggleLike = useCallback((postId: string) => {
    if (pendingLikePostIdsRef.current.has(postId)) {
      return;
    }

    pendingLikePostIdsRef.current.add(postId);
    setPendingLikePostIds(new Set(pendingLikePostIdsRef.current));
    toggleLikeMutation.mutate(postId, {
      onSettled: () => {
        pendingLikePostIdsRef.current.delete(postId);
        setPendingLikePostIds(new Set(pendingLikePostIdsRef.current));
      },
    });
  }, [toggleLikeMutation]);

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        {isInitialLoading ? <FeedSkeleton /> : null}
        {isInitialError ? <FeedErrorView onRetry={handleRefresh} /> : null}
        {isEmpty ? <FeedEmptyView onRefresh={handleRefresh} /> : null}
        {hasPosts ? (
          <FeedList
            onToggleLike={handleToggleLike}
            isFetchingNextPage={isFetchingNextPage}
            onEndReached={handleEndReached}
            onRefresh={handleRefresh}
            pendingLikePostIds={pendingLikePostIds}
            posts={posts}
            refreshing={isRefreshing}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  safeArea: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
});
