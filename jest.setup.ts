import 'react-native-gesture-handler/jestSetup';

jest.mock('react-native-reanimated', () => {
  const React = require('react');
  const RN = require('react-native');

  const AnimatedView = React.forwardRef((props: any, ref: any) =>
    React.createElement(RN.View, {...props, ref}, props.children),
  );

  const AnimatedText = React.forwardRef((props: any, ref: any) =>
    React.createElement(RN.Text, {...props, ref}, props.children),
  );

  const passthrough = (value: any) => value;

  return {
    __esModule: true,
    default: {
      View: AnimatedView,
      Text: AnimatedText,
      createAnimatedComponent: (Component: any) => Component,
    },
    View: AnimatedView,
    Text: AnimatedText,
    createAnimatedComponent: (Component: any) => Component,
    useSharedValue: (value: any) => ({value}),
    useAnimatedStyle: (updater: any) => updater(),
    useDerivedValue: (updater: any) => ({value: updater()}),
    useAnimatedProps: (updater: any) => updater(),
    withSpring: passthrough,
    withTiming: passthrough,
    withDelay: (_delay: number, value: any) => value,
    withRepeat: passthrough,
    withSequence: (...values: any[]) => values[0],
    runOnJS: (fn: Function) => fn,
    interpolate: (value: number, input: number[], output: number[]) => {
      if (input.length < 2 || output.length < 2) {
        return output[0] ?? value;
      }
      const progress = (value - input[0]) / (input[input.length - 1] - input[0] || 1);
      return output[0] + progress * (output[output.length - 1] - output[0]);
    },
    Layout: {springify: () => ({})},
    FadeIn: {},
    FadeOut: {},
    FadeInDown: {delay: () => ({})},
    FadeOutDown: {},
    SlideInDown: {},
    Easing: {
      out: (value: any) => value,
      quad: 'quad',
      cubic: 'cubic',
      bezier: () => ({}),
    },
  };
});

jest.mock('react-native-worklets', () => ({
  scheduleOnUI: (fn: Function) => fn(),
  scheduleOnRN: (fn: Function, ...args: unknown[]) => fn(...args),
}));

jest.mock('@shopify/react-native-skia', () => {
  const React = require('react');
  const {View} = require('react-native');
  const Mock = ({children}: {children?: any}) => React.createElement(View, null, children);

  return {
    Canvas: Mock,
    Circle: Mock,
    Group: Mock,
    LinearGradient: Mock,
    Rect: Mock,
    Path: Mock,
    BlurMask: Mock,
    vec: (x: number, y: number) => ({x, y}),
    Skia: {
      Path: {
        Make: () => ({
          moveTo: jest.fn(),
          quadTo: jest.fn(),
          addArc: jest.fn(),
        }),
      },
    },
  };
});

jest.mock('react-native-mmkv', () => {
  class MockMMKV {
    private store = new Map<string, string>();

    getString(key: string) {
      return this.store.get(key);
    }

    set(key: string, value: string | number | boolean) {
      this.store.set(key, String(value));
    }

    delete(key: string) {
      this.store.delete(key);
    }
  }

  return {MMKV: MockMMKV};
});

jest.mock('react-native-vector-icons/Feather', () => 'Feather');
jest.mock('react-native-vector-icons/MaterialCommunityIcons', () => 'MaterialCommunityIcons');

jest.mock('react-native-haptic-feedback', () => ({
  trigger: jest.fn(),
}));

jest.mock('lottie-react-native', () => 'LottieView');
