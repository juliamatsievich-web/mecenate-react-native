import { env } from '@/shared/api/config/env';
import { ApiError } from '@/shared/api/http/apiError';

type Primitive = string | number | boolean | null | undefined;

export type QueryParams = Record<string, Primitive>;

type RequestOptions = {
  path: string;
  token?: string;
  query?: QueryParams;
  signal?: AbortSignal;
};

const buildUrl = (path: string, query?: QueryParams) => {
  if (!env.apiBaseUrl) {
    throw new ApiError('API base URL is not configured');
  }

  const normalizedBaseUrl = env.apiBaseUrl.endsWith('/') ? env.apiBaseUrl : `${env.apiBaseUrl}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  const url = new URL(normalizedPath, normalizedBaseUrl);

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
};

export const apiClient = {
  async get<TResponse>({ path, query, signal, token }: RequestOptions): Promise<TResponse> {
    const requestUrl = buildUrl(path, query);

    let response: Response;

    try {
      response = await fetch(requestUrl, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token ?? env.authToken}`,
        },
        signal,
      });
    } catch (error) {
      throw new ApiError('Network request failed', { details: error });
    }

    const contentType = response.headers.get('content-type') ?? '';
    const body = contentType.includes('application/json')
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      throw new ApiError(`Request failed with status ${response.status}`, {
        status: response.status,
        details: body,
      });
    }

    return body as TResponse;
  },
  async post<TResponse>({ path, query, signal, token }: RequestOptions): Promise<TResponse> {
    const requestUrl = buildUrl(path, query);

    let response: Response;

    try {
      response = await fetch(requestUrl, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          Authorization: `Bearer ${token ?? env.authToken}`,
        },
        signal,
      });
    } catch (error) {
      throw new ApiError('Network request failed', { details: error });
    }

    const contentType = response.headers.get('content-type') ?? '';
    const body = contentType.includes('application/json')
      ? await response.json()
      : await response.text();

    if (!response.ok) {
      throw new ApiError(`Request failed with status ${response.status}`, {
        status: response.status,
        details: body,
      });
    }

    return body as TResponse;
  },
};
