import { EmptyState } from '@/shared/ui';

interface FeedEmptyViewProps {
  onRefresh: () => void;
}

export const FeedEmptyView = ({ onRefresh }: FeedEmptyViewProps) => {
  return (
    <EmptyState
      buttonLabel="Обновить"
      onAction={onRefresh}
      title="По вашему запросу ничего не найдено"
    />
  );
};
