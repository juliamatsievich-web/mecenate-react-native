const parseBoolean = (value?: string) => value === 'true';

const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim() ?? '';

export const env = {
  apiBaseUrl,
  authToken:
    process.env.EXPO_PUBLIC_AUTH_TOKEN?.trim() ?? '00000000-0000-0000-0000-000000000000',
  useMockApi: parseBoolean(process.env.EXPO_PUBLIC_USE_MOCK_API) || !apiBaseUrl,
  simulateFeedError: parseBoolean(process.env.EXPO_PUBLIC_SIMULATE_FEED_ERROR),
  feedPageSize: Number(process.env.EXPO_PUBLIC_FEED_PAGE_SIZE ?? 10),
} as const;
