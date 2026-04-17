import { TextStyle } from 'react-native';

export const fontFamily = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semibold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
};

export const typography: Record<string, TextStyle> = {
  authorName: {
    fontFamily: fontFamily.bold,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '700',
  },
  title: {
    fontFamily: fontFamily.bold,
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '700',
  },
  body: {
    fontFamily: fontFamily.medium,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '500',
  },
  bodyStrong: {
    fontFamily: fontFamily.semibold,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
  },
  button: {
    fontFamily: fontFamily.semibold,
    fontSize: 15,
    lineHeight: 26,
    fontWeight: '600',
  },
  meta: {
    fontFamily: fontFamily.bold,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
  },
};

export type TypographyToken = keyof typeof typography;
