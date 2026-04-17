import { InfiniteData, useMutation, useQueryClient } from '@tanstack/react-query';

import { togglePostLike } from '@/features/feed/api/togglePostLike';
import { FeedPage } from '@/features/feed/api/feed.types';
import { FeedTierFilter } from '@/stores/feedUiStore';

type UseToggleLikeMutationParams = {
  token: string;
  simulateError: boolean;
  tierFilter: FeedTierFilter;
};

export const useToggleLikeMutation = ({
  token,
  simulateError,
  tierFilter,
}: UseToggleLikeMutationParams) => {
  const queryClient = useQueryClient();
  const queryKey = ['feed', token, simulateError, tierFilter] as const;

  return useMutation({
    mutationFn: (postId: string) => togglePostLike({ postId, token }),
    onSuccess: ({ isLiked, likesCount }, postId) => {
      queryClient.setQueryData<InfiniteData<FeedPage>>(queryKey, (currentData) => {
        if (!currentData) {
          return currentData;
        }

        return {
          ...currentData,
          pages: currentData.pages.map((page) => ({
            ...page,
            items: page.items.map((item) =>
              item.id === postId
                ? {
                    ...item,
                    isLiked,
                    likesCount,
                  }
                : item,
            ),
          })),
        };
      });
    },
  });
};
