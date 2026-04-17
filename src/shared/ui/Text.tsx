import { PropsWithChildren } from 'react';
import { StyleProp, Text as RNText, TextStyle } from 'react-native';

import { colors, ColorToken } from '@/shared/theme/tokens/colors';
import { typography, TypographyToken } from '@/shared/theme/tokens/typography';

interface AppTextProps extends PropsWithChildren {
  variant?: TypographyToken;
  color?: ColorToken;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  testID?: string;
}

export const Text = ({
  children,
  variant = 'body',
  color = 'textPrimary',
  style,
  numberOfLines,
  testID,
}: AppTextProps) => {
  return (
    <RNText
      numberOfLines={numberOfLines}
      style={[typography[variant], { color: colors[color] }, style]}
      testID={testID}>
      {children}
    </RNText>
  );
};
