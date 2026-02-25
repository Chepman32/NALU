import React, {useEffect} from 'react';
import {AccessibilityInfo, StyleSheet, View} from 'react-native';
import {
  Canvas,
  Circle,
  Group,
  LinearGradient,
  Rect,
  vec,
} from '@shopify/react-native-skia';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import {NaluText} from '../components/common/NaluText';
import {RootStackParamList} from '../navigation/types';
import {color} from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'SPLASH'>;

export const SplashScreen = ({navigation}: Props) => {
  const progress = useSharedValue(0);
  const logoOpacity = useSharedValue(0);
  const [reduceMotion, setReduceMotion] = React.useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.announceForAccessibility('Nalu, loading');

    AccessibilityInfo.isReduceMotionEnabled().then(value => {
      if (mounted) {
        setReduceMotion(value);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const duration = reduceMotion ? 900 : 1400;

    progress.value = withTiming(1, {
      duration,
      easing: reduceMotion ? Easing.out(Easing.quad) : Easing.bezier(0.4, 0, 0.2, 1),
    });

    logoOpacity.value = withTiming(1, {
      duration: 300,
      easing: Easing.out(Easing.quad),
    });

    const timer = setTimeout(() => {
      navigation.replace('MAIN_TABS');
    }, duration + 60);

    return () => clearTimeout(timer);
  }, [logoOpacity, navigation, progress, reduceMotion]);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.value, [0, 0.15, 1], [0, 1, 1]),
  }));

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [
      {
        scale: interpolate(progress.value, [0, 0.4, 1], [0.95, 1, 1.05]),
      },
    ],
  }));

  const diffusionStyle = useAnimatedStyle(() => ({
    transform: [{scale: interpolate(progress.value, [0.2, 1], [0, 8])}],
    opacity: interpolate(progress.value, [0.1, 1], [0.2, 1]),
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[StyleSheet.absoluteFill, overlayStyle]}>
        <Canvas style={StyleSheet.absoluteFill}>
          <Rect x={0} y={0} width={390} height={844} color={color.background} />
          <Rect x={0} y={0} width={390} height={844}>
            <LinearGradient
              start={vec(195, 0)}
              end={vec(195, 844)}
              colors={['#0A0E1A', '#1A5276']}
            />
          </Rect>
          <Group>
            <Circle cx={195} cy={260} r={4} color={'#FFFFFF'} opacity={0.8} />
            <Circle cx={195} cy={360} r={24} color={'rgba(148,212,255,0.2)'} />
            <Circle cx={195} cy={360} r={60} color={'rgba(46,134,193,0.16)'} />
            <Circle cx={195} cy={360} r={120} color={'rgba(46,134,193,0.11)'} />
            <Circle cx={195} cy={360} r={180} color={'rgba(46,134,193,0.08)'} />
          </Group>
        </Canvas>
      </Animated.View>

      <Animated.View style={[styles.diffusion, diffusionStyle]} />

      <Animated.View style={logoStyle}>
        <NaluText style={styles.logo} variant="display" colorOverride={'#FFFFFF'}>
          NALU
        </NaluText>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: color.background,
  },
  logo: {
    letterSpacing: 1.8,
  },
  diffusion: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(46,134,193,0.26)',
  },
});
