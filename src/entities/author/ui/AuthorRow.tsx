import { StyleSheet, View } from 'react-native';

import { Author } from '@/entities/author/model/author.types';
import { theme } from '@/shared/theme/theme';
import { Avatar, Text } from '@/shared/ui';

interface AuthorRowProps {
  author: Author;
}

export const AuthorRow = ({ author }: AuthorRowProps) => {
  return (
    <View style={styles.container}>
      <Avatar uri={author.avatarUrl} />
      <Text numberOfLines={1} variant="authorName">
        {author.name}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
});
