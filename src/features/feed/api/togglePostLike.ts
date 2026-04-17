import { z } from 'zod';

import { endpoints } from '@/shared/api/config/endpoints';
import { apiClient } from '@/shared/api/http/apiClient';
import { ApiError } from '@/shared/api/http/apiError';

const likePayloadSchema = z.object({
  isLiked: z.boolean(),
  likesCount: z.coerce.number().int().nonnegative(),
});

const likeResponseSchema = z.object({
  data: likePayloadSchema,
});

export type TogglePostLikeParams = {
  postId: string;
  token: string;
};

export type TogglePostLikeResult = z.infer<typeof likePayloadSchema>;

export const togglePostLike = async ({
  postId,
  token,
}: TogglePostLikeParams): Promise<TogglePostLikeResult> => {
  const response = await apiClient.post<unknown>({
    path: endpoints.postLike(postId),
    token,
  });

  const parsedResponse = likeResponseSchema.safeParse(response);

  if (!parsedResponse.success) {
    throw new ApiError('Like response validation failed', {
      details: parsedResponse.error.flatten(),
    });
  }

  return parsedResponse.data.data;
};
