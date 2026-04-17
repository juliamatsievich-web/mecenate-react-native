import { fireEvent, render } from '@testing-library/react-native';

import { Post } from '@/entities/post/model/post.types';
import { PostCard } from '@/entities/post/ui/PostCard';

const basePost: Post = {
  id: 'post-1',
  author: { id: 'author-1', name: 'Петр Федько', avatarUrl: null },
  title: 'Подготовка к лету',
  body: 'Текст превью',
  previewText: 'Текст превью',
  coverUrl: null,
  likesCount: 12,
  isLiked: false,
  commentsCount: 19,
  tier: 'free',
  isLocked: false,
  hasMorePreview: false,
};

describe('PostCard', () => {
  it('renders free post content', () => {
    const screen = render(<PostCard post={basePost} />);

    expect(screen.getByText('Подготовка к лету')).toBeTruthy();
    expect(screen.getByText('Текст превью')).toBeTruthy();
  });

  it('renders paid stub instead of preview text', () => {
    const screen = render(
      <PostCard
        post={{
          ...basePost,
          tier: 'paid',
          isLocked: true,
        }}
      />,
    );

    expect(screen.getByText(/Контент скрыт пользователем/i)).toBeTruthy();
    expect(screen.queryByText('Текст превью')).toBeNull();
  });

  it('expands current card on show more', () => {
    const screen = render(
      <PostCard
        post={{
          ...basePost,
          hasMorePreview: true,
        }}
      />,
    );

    expect(screen.getByText('Показать еще')).toBeTruthy();
    fireEvent.press(screen.getByTestId('show-more-post-1'));
    expect(screen.queryByText('Показать еще')).toBeNull();
  });
});
