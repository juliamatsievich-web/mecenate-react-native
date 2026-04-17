import { colors } from './tokens/colors';
import { radius } from './tokens/radius';
import { spacing } from './tokens/spacing';
import { fontFamily, typography } from './tokens/typography';

export const theme = {
  colors,
  radius,
  spacing,
  typography,
  fontFamily,
};

export type AppTheme = typeof theme;
