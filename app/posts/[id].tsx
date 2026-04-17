import { useLocalSearchParams } from 'expo-router';

import { PostDetailsScreen } from '@/screens/post-details/PostDetailsScreen';

const PostDetailsRoute = () => {
  const { id } = useLocalSearchParams<{ id?: string }>();

  return <PostDetailsScreen postId={id ?? ''} />;
};

export default PostDetailsRoute;
