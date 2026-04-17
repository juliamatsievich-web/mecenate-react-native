import { FeedTierFilter } from '@/stores/feedUiStore';

export type AuthorDto = {
  id: string;
  name?: string;
  displayName?: string;
  username?: string;
  avatarUrl: string | null;
};

export type PostDto = {
  id: string;
  author: AuthorDto;
  title: string | null;
  body: string | null;
  coverUrl: string | null;
  likesCount: number;
  isLiked: boolean;
  commentsCount: number;
  createdAt: string;
  tier: 'free' | 'paid';
};

export type FeedDtoResponse =
  | {
      items: PostDto[];
      nextCursor: string | null;
      hasMore: boolean;
    }
  | {
      posts: PostDto[];
      nextCursor: string | null;
      hasMore: boolean;
    };

export type FeedPage = {
  items: PostDto[];
  nextCursor: string | null;
  hasMore: boolean;
};

export type GetFeedParams = {
  cursor?: string | null;
  limit?: number;
  token: string;
  simulateError?: boolean;
  tierFilter?: FeedTierFilter;
};
