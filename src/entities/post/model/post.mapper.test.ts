import { mapPostDto } from '@/entities/post/model/post.mapper';
import { PostDto } from '@/features/feed/api/feed.types';

describe('mapPostDto', () => {
  it('computes locked state and normalizes empty title', () => {
    const dto: PostDto = {
      id: 'post-1',
      author: {
        id: 'author-1',
        name: 'Петр Федько',
        avatarUrl: null,
      },
      title: '   ',
      body: null,
      coverUrl: null,
      likesCount: 5,
      isLiked: false,
      commentsCount: 2,
      createdAt: '2026-04-14T08:00:00.000Z',
      tier: 'paid',
    };

    const result = mapPostDto(dto);

    expect(result.isLocked).toBe(true);
    expect(result.title).toBeNull();
    expect(result.previewText).toBe('');
    expect(result.author.name).toBe('Петр Федько');
  });

  it('uses displayName when name is missing', () => {
    const dto: PostDto = {
      id: 'post-2',
      author: {
        id: 'author-2',
        displayName: 'Леша Крид',
        avatarUrl: null,
      },
      title: 'Заголовок',
      body: 'Текст',
      coverUrl: null,
      likesCount: 1,
      isLiked: true,
      commentsCount: 0,
      createdAt: '2026-04-14T09:00:00.000Z',
      tier: 'free',
    };

    const result = mapPostDto(dto);

    expect(result.author.name).toBe('Леша Крид');
    expect(result.isLiked).toBe(true);
  });
});
