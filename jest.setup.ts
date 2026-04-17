jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));

jest.mock('expo-image', () => {
  const React = require('react');
  const { Image } = require('react-native');

  return {
    Image: (props: Record<string, unknown>) => React.createElement(Image, props),
  };
});
