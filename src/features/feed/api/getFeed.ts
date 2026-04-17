import { endpoints } from '@/shared/api/config/endpoints';
import { env } from '@/shared/api/config/env';
import { apiClient, QueryParams } from '@/shared/api/http/apiClient';
import { ApiError } from '@/shared/api/http/apiError';
import { designAssets } from '@/shared/config/designAssets';
import { feedResponseSchema } from '@/features/feed/api/feed.schemas';
import { FeedDtoResponse, FeedPage, GetFeedParams, PostDto } from '@/features/feed/api/feed.types';

const mockPosts: PostDto[] = [
  {
    id: 'post-1',
    author: { id: 'author-1', name: 'Петр Федько', avatarUrl: designAssets.mock.avatarPrimary },
    title: 'Подготовка к лету',
    body: 'Когда вы начинаете бегать по утрам, но чувствуете, что каждый шаг дается с трудом, важно не ускоряться слишком рано, а спокойно встроить ритм в расписание.',
    coverUrl: designAssets.mock.coverRunning,
    likesCount: 12,
    isLiked: false,
    commentsCount: 19,
    createdAt: '2026-04-14T08:00:00.000Z',
    tier: 'free',
  },
  {
    id: 'post-2',
    author: { id: 'author-2', name: 'Леша Крид', avatarUrl: designAssets.mock.avatarSecondary },
    title: 'Подготовка к лету',
    body: 'Когда вы начинаете бегать по утрам, но чувствуете, что каждый шаг дается с трудом, полезно чередовать нагрузку и восстановление. Этот текст длиннее макета, чтобы показать кнопку раскрытия превью.',
    coverUrl: designAssets.mock.coverComics,
    likesCount: 13,
    isLiked: true,
    commentsCount: 19,
    createdAt: '2026-04-14T09:00:00.000Z',
    tier: 'free',
  },
  {
    id: 'post-3',
    author: { id: 'author-1', name: 'Петр Федько', avatarUrl: designAssets.mock.avatarPrimary },
    title: null,
    body: '',
    coverUrl: designAssets.mock.coverRunning,
    likesCount: 0,
    isLiked: false,
    commentsCount: 0,
    createdAt: '2026-04-14T10:00:00.000Z',
    tier: 'paid',
  },
  {
    id: 'post-4',
    author: { id: 'author-2', name: 'Леша Крид', avatarUrl: designAssets.mock.avatarSecondary },
    title: 'Подготовка к лету',
    body: 'Когда вы начинаете бегать по утрам, но чувствуете, что каждый шаг дается. Когда вы начинаете бегать по утрам, но чувствуете, что каждый шаг дается. Когда вы начинаете бегать по утрам, но чувствуете, что каждый шаг дается.',
    coverUrl: designAssets.mock.coverPoster,
    likesCount: 12,
    isLiked: false,
    commentsCount: 19,
    createdAt: '2026-04-14T11:00:00.000Z',
    tier: 'free',
  },
  {
    id: 'post-5',
    author: { id: 'author-3', name: 'Ler04ka', avatarUrl: designAssets.mock.avatarTertiary },
    title: 'Подготовка к лету',
    body: 'Когда вы начинаете бегать по утрам, но чувствуете, что каждый шаг дается.',
    coverUrl: designAssets.mock.coverComics,
    likesCount: 12,
    isLiked: false,
    commentsCount: 19,
    createdAt: '2026-04-14T12:00:00.000Z',
    tier: 'free',
  },
];

const normalizeFeedResponse = (response: FeedDtoResponse): FeedPage => ({
  items: 'items' in response ? response.items : response.posts,
  nextCursor: response.nextCursor,
  hasMore: response.hasMore,
});

const pickPayload = (response: unknown) => {
  if (response && typeof response === 'object' && 'data' in response) {
    return response.data;
  }

  return response;
};

const filterMockPosts = (posts: PostDto[], tierFilter?: GetFeedParams['tierFilter']) => {
  if (!tierFilter || tierFilter === 'all') {
    return posts;
  }

  return posts.filter((post) => post.tier === tierFilter);
};

export const buildFeedQueryParams = ({
  cursor,
  limit = env.feedPageSize,
  simulateError,
  tierFilter,
}: Omit<GetFeedParams, 'token'>): QueryParams => ({
  cursor: cursor ?? undefined,
  limit,
  simulate_error: simulateError ? 'true' : undefined,
  tier: tierFilter && tierFilter !== 'all' ? tierFilter : undefined,
});

const getMockFeed = async ({
  cursor,
  limit = env.feedPageSize,
  simulateError,
  tierFilter,
}: Omit<GetFeedParams, 'token'>): Promise<FeedPage> => {
  if (simulateError) {
    throw new ApiError('Mocked feed error');
  }

  const posts = filterMockPosts(mockPosts, tierFilter);
  const startIndex = cursor ? posts.findIndex((post) => post.id === cursor) + 1 : 0;
  const items = posts.slice(startIndex, startIndex + limit);
  const hasMore = startIndex + limit < posts.length;

  return {
    items,
    nextCursor: hasMore ? items[items.length - 1]?.id ?? null : null,
    hasMore,
  };
};

export const getFeed = async (params: GetFeedParams): Promise<FeedPage> => {
  if (env.useMockApi) {
    return getMockFeed(params);
  }

  const rawResponse = await apiClient.get<unknown>({
    path: endpoints.posts,
    query: buildFeedQueryParams(params),
    signal: undefined,
    token: params.token,
  });

  const parsedResponse = feedResponseSchema.safeParse(pickPayload(rawResponse));

  if (!parsedResponse.success) {
    throw new ApiError('Feed response validation failed', {
      details: parsedResponse.error.flatten(),
    });
  }

  return normalizeFeedResponse(parsedResponse.data);
};
