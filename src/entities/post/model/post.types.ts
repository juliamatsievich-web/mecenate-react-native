import { Author } from '@/entities/author/model/author.types';

export type PostTier = 'free' | 'paid';

export type Post = {
  id: string;
  author: Author;
  title: string | null;
  body: string;
  previewText: string;
  coverUrl: string | null;
  likesCount: number;
  isLiked: boolean;
  commentsCount: number;
  tier: PostTier;
  isLocked: boolean;
  hasMorePreview: boolean;
};
