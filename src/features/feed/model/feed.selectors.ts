import { InfiniteData } from '@tanstack/react-query';

import { mapPostDto } from '@/entities/post/model/post.mapper';
import { Post } from '@/entities/post/model/post.types';
import { FeedPage } from '@/features/feed/api/feed.types';

export const selectFeedPosts = (data?: InfiniteData<FeedPage>): Post[] =>
  data?.pages.flatMap((page) => page.items.map(mapPostDto)) ?? [];

export const getNextFeedCursor = (page: FeedPage) => {
  if (!page.hasMore) {
    return undefined;
  }

  return page.nextCursor ?? undefined;
};
