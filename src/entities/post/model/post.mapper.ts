import { Author } from '@/entities/author/model/author.types';
import { Post } from '@/entities/post/model/post.types';
import { PostDto } from '@/features/feed/api/feed.types';

const normalizeText = (value?: string | null) => value?.trim() ?? '';

const getAuthorName = (dto: PostDto) =>
  normalizeText(dto.author.displayName) ||
  normalizeText(dto.author.name) ||
  normalizeText(dto.author.username) ||
  'Автор';

const createAuthor = (dto: PostDto): Author => ({
  id: dto.author.id,
  name: getAuthorName(dto),
  avatarUrl: dto.author.avatarUrl ?? null,
});

export const mapPostDto = (dto: PostDto): Post => {
  const body = normalizeText(dto.body);
  const title = normalizeText(dto.title);
  const previewText = body;
  const isLocked = dto.tier === 'paid';

  return {
    id: dto.id,
    author: createAuthor(dto),
    title: title || null,
    body,
    previewText,
    coverUrl: dto.coverUrl ?? null,
    likesCount: dto.likesCount,
    isLiked: dto.isLiked,
    commentsCount: dto.commentsCount,
    tier: dto.tier,
    isLocked,
    hasMorePreview: body.length > 80,
  };
};
