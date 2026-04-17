import { fireEvent, render } from '@testing-library/react-native';

import { FeedEmptyView } from '@/features/feed/ui/FeedEmptyView';
import { FeedErrorView } from '@/features/feed/ui/FeedErrorView';

describe('Feed states', () => {
  it('renders error state with retry button', () => {
    const onRetry = jest.fn();
    const screen = render(<FeedErrorView onRetry={onRetry} />);

    expect(screen.getByText('Не удалось загрузить публикации')).toBeTruthy();
    fireEvent.press(screen.getByText('Повторить'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('renders empty state with refresh action', () => {
    const onRefresh = jest.fn();
    const screen = render(<FeedEmptyView onRefresh={onRefresh} />);

    expect(screen.getByText('По вашему запросу ничего не найдено')).toBeTruthy();
    fireEvent.press(screen.getByText('Обновить'));
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });
});
