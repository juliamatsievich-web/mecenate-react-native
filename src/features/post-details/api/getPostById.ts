import { z } from 'zod';

import { mapPostDto } from '@/entities/post/model/post.mapper';
import { Post } from '@/entities/post/model/post.types';
import { postDtoSchema } from '@/features/feed/api/feed.schemas';
import { endpoints } from '@/shared/api/config/endpoints';
import { apiClient } from '@/shared/api/http/apiClient';
import { ApiError } from '@/shared/api/http/apiError';

const postResponseSchema = z.object({
  data: z.object({
    post: postDtoSchema,
  }),
});

type GetPostByIdParams = {
  id: string;
  token: string;
};

export const getPostById = async ({ id, token }: GetPostByIdParams): Promise<Post> => {
  const rawResponse = await apiClient.get<unknown>({
    path: endpoints.postById(id),
    token,
  });

  const parsedResponse = postResponseSchema.safeParse(rawResponse);

  if (!parsedResponse.success) {
    throw new ApiError('Post detail response validation failed', {
      details: parsedResponse.error.flatten(),
    });
  }

  return mapPostDto(parsedResponse.data.data.post);
};
