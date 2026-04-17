import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { theme } from '@/shared/theme/theme';

interface AvatarProps {
  uri?: string | null;
  size?: number;
}

export const Avatar = ({ uri, size = 40 }: AvatarProps) => {
  return (
    <View style={[styles.container, { borderRadius: size / 2, height: size, width: size }]}>
      {uri ? <Image contentFit="cover" source={{ uri }} style={StyleSheet.absoluteFillObject} /> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.skeleton,
    overflow: 'hidden',
  },
});
