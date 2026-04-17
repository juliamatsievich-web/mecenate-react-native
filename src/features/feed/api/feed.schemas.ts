import { z } from 'zod';

const idSchema = z.union([z.string(), z.number()]).transform(String);
const nullableStringSchema = z.string().trim().min(1).nullish().transform((value) => value ?? null);

const pickAuthorName = (author: { displayName?: string; name?: string; username?: string }) =>
  author.displayName?.trim() || author.name?.trim() || author.username?.trim() || 'Автор';

export const authorDtoSchema = z.object({
  id: idSchema,
  name: z.string().trim().min(1).optional(),
  displayName: z.string().trim().min(1).optional(),
  username: z.string().trim().min(1).optional(),
  avatarUrl: nullableStringSchema,
})
  .transform((author) => ({
    ...author,
    name: pickAuthorName(author),
  }));

export const postDtoSchema = z.object({
  id: idSchema,
  author: authorDtoSchema,
  title: nullableStringSchema,
  body: z.string().nullish().transform((value) => value ?? null),
  coverUrl: nullableStringSchema,
  likesCount: z.coerce.number().int().nonnegative(),
  isLiked: z.boolean().optional().default(false),
  commentsCount: z.coerce.number().int().nonnegative(),
  createdAt: z.string(),
  tier: z.enum(['free', 'paid']),
});

export const feedResponseSchema = z.union([
  z.object({
    items: z.array(postDtoSchema),
    nextCursor: z.string().nullish().transform((value) => value ?? null),
    hasMore: z.boolean(),
  }),
  z.object({
    posts: z.array(postDtoSchema),
    nextCursor: z.string().nullish().transform((value) => value ?? null),
    hasMore: z.boolean(),
  }),
]);
