import { ErrorState } from '@/shared/ui';

interface FeedErrorViewProps {
  onRetry: () => void;
}

export const FeedErrorView = ({ onRetry }: FeedErrorViewProps) => {
  return (
    <ErrorState
      buttonLabel="Повторить"
      onRetry={onRetry}
      title="Не удалось загрузить публикации"
    />
  );
};
