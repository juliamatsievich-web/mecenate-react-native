import { useInfiniteQuery } from '@tanstack/react-query';

import { getFeed } from '@/features/feed/api/getFeed';
import { getNextFeedCursor, selectFeedPosts } from '@/features/feed/model/feed.selectors';
import { FeedTierFilter } from '@/stores/feedUiStore';

type UseFeedInfiniteQueryParams = {
  token: string;
  simulateError: boolean;
  tierFilter: FeedTierFilter;
};

export const useFeedInfiniteQuery = ({
  token,
  simulateError,
  tierFilter,
}: UseFeedInfiniteQueryParams) => {
  return useInfiniteQuery({
    queryKey: ['feed', token, simulateError, tierFilter],
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) =>
      getFeed({
        cursor: pageParam,
        token,
        simulateError,
        tierFilter,
      }),
    getNextPageParam: getNextFeedCursor,
    select: selectFeedPosts,
  });
};
