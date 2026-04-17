import { fireEvent, waitFor } from '@testing-library/react-native';

import { getFeed } from '@/features/feed/api/getFeed';
import { rootStore } from '@/stores/rootStore';
import { renderWithProviders } from '@/test-utils/renderWithProviders';

import { FeedScreen } from './FeedScreen';

jest.mock('@/features/feed/api/getFeed', () => ({
  getFeed: jest.fn(),
}));

const mockedGetFeed = getFeed as jest.MockedFunction<typeof getFeed>;

describe('FeedScreen', () => {
  beforeEach(() => {
    mockedGetFeed.mockReset();
    rootStore.feedUiStore.setSimulateError(false);
    rootStore.feedUiStore.setTierFilter('all');
    rootStore.sessionStore.setAuthToken('token');
  });

  it('loads the first page and requests the next page on end reached', async () => {
    mockedGetFeed
      .mockResolvedValueOnce({
        items: [
          {
            id: 'post-1',
            author: { id: 'author-1', name: 'Петр Федько', avatarUrl: null },
            title: 'Подготовка к лету',
            body: 'Текст превью',
            coverUrl: null,
            likesCount: 1,
            isLiked: false,
            commentsCount: 2,
            createdAt: '2026-04-14T08:00:00.000Z',
            tier: 'free',
          },
        ],
        nextCursor: 'post-1',
        hasMore: true,
      })
      .mockResolvedValueOnce({
        items: [
          {
            id: 'post-2',
            author: { id: 'author-2', name: 'Леша Крид', avatarUrl: null },
            title: 'Вторая карточка',
            body: 'Еще текст',
            coverUrl: null,
            likesCount: 2,
            isLiked: false,
            commentsCount: 3,
            createdAt: '2026-04-14T09:00:00.000Z',
            tier: 'free',
          },
        ],
        nextCursor: null,
        hasMore: false,
      });

    const screen = renderWithProviders(<FeedScreen />);

    await waitFor(() => expect(screen.getByText('Подготовка к лету')).toBeTruthy());

    fireEvent(screen.getByTestId('feed-list'), 'onEndReached');

    await waitFor(() => expect(mockedGetFeed).toHaveBeenCalledTimes(2));
  });

  it('shows full-screen error and retries successfully', async () => {
    mockedGetFeed
      .mockRejectedValueOnce(new Error('boom'))
      .mockResolvedValueOnce({
        items: [
          {
            id: 'post-1',
            author: { id: 'author-1', name: 'Петр Федько', avatarUrl: null },
            title: 'Подготовка к лету',
            body: 'Текст превью',
            coverUrl: null,
            likesCount: 1,
            isLiked: false,
            commentsCount: 2,
            createdAt: '2026-04-14T08:00:00.000Z',
            tier: 'free',
          },
        ],
        nextCursor: null,
        hasMore: false,
      });

    const screen = renderWithProviders(<FeedScreen />);

    await waitFor(() =>
      expect(screen.getByText('Не удалось загрузить публикации')).toBeTruthy(),
    );

    fireEvent.press(screen.getByText('Повторить'));

    await waitFor(() => expect(screen.getByText('Подготовка к лету')).toBeTruthy());
  });
});
