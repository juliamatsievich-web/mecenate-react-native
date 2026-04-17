export const endpoints = {
  posts: '/posts',
  postById: (id: string) => `/posts/${id}`,
  postLike: (id: string) => `/posts/${id}/like`,
} as const;
