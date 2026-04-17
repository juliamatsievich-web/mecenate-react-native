import { observer } from 'mobx-react-lite';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AuthorRow } from '@/entities/author/ui/AuthorRow';
import { PostMeta } from '@/entities/post/ui/PostMeta';
import { useRootStore } from '@/core/providers/StoreProvider';
import { usePostDetailsQuery } from '@/features/post-details/model/usePostDetailsQuery';
import { theme } from '@/shared/theme/theme';
import { ErrorState, Loader, Text } from '@/shared/ui';

type PostDetailsScreenProps = {
  postId: string;
};

export const PostDetailsScreen = observer(({ postId }: PostDetailsScreenProps) => {
  const router = useRouter();
  const { sessionStore } = useRootStore();
  const postQuery = usePostDetailsQuery({ id: postId, token: sessionStore.authToken });

  const handleRetry = () => {
    void postQuery.refetch();
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text color="primary" variant="bodyStrong">
            Назад
          </Text>
        </Pressable>

        {postQuery.isLoading ? (
          <View style={styles.loader}>
            <Loader />
          </View>
        ) : null}

        {postQuery.isError ? (
          <ErrorState
            buttonLabel="Повторить"
            compact
            onRetry={handleRetry}
            title="Не удалось загрузить публикацию"
          />
        ) : null}

        {postQuery.data ? (
          <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.card}>
              <View style={styles.authorRow}>
                <AuthorRow author={postQuery.data.author} />
              </View>

              {postQuery.data.coverUrl ? (
                <Image contentFit="cover" source={{ uri: postQuery.data.coverUrl }} style={styles.cover} />
              ) : null}

              <View style={styles.content}>
                {postQuery.data.title ? <Text variant="title">{postQuery.data.title}</Text> : null}
                <Text variant="body">{postQuery.data.body || postQuery.data.previewText}</Text>
              </View>

              <View style={styles.meta}>
                <PostMeta
                  commentsCount={postQuery.data.commentsCount}
                  liked={postQuery.data.isLiked}
                  likesCount={postQuery.data.likesCount}
                />
              </View>
            </View>
          </ScrollView>
        ) : null}
      </View>
    </SafeAreaView>
  );
});

const styles = StyleSheet.create({
  authorRow: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
  },
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  content: {
    gap: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  contentContainer: {
    paddingBottom: theme.spacing.xxxl,
  },
  cover: {
    height: 393,
    marginTop: theme.spacing.lg,
    width: '100%',
  },
  loader: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.xxxl,
  },
  meta: {
    paddingBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  safeArea: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
});
