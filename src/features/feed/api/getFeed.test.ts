import { getFeed, buildFeedQueryParams } from '@/features/feed/api/getFeed';

describe('feed api helpers', () => {
  it('builds query params for pagination and simulate_error', () => {
    expect(
      buildFeedQueryParams({
        cursor: 'cursor-1',
        limit: 20,
        simulateError: true,
        tierFilter: 'paid',
      }),
    ).toEqual({
      cursor: 'cursor-1',
      limit: 20,
      simulate_error: 'true',
      tier: 'paid',
    });
  });

  it('returns next cursor in mock mode', async () => {
    const page = await getFeed({
      token: 'token',
      cursor: null,
      limit: 2,
      simulateError: false,
      tierFilter: 'all',
    });

    expect(page.items).toHaveLength(2);
    expect(page.hasMore).toBe(true);
    expect(page.nextCursor).toBe('post-2');
  });
});
