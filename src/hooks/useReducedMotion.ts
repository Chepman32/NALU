import {AccessibilityInfo} from 'react-native';
import {useEffect, useState} from 'react';

import {useNaluStore} from '../store/useNaluStore';

export const useReducedMotion = () => {
  const override = useNaluStore(state => state.preferences.reduceMotionOverride);
  const [systemReduceMotion, setSystemReduceMotion] = useState(false);

  useEffect(() => {
    let mounted = true;

    AccessibilityInfo.isReduceMotionEnabled().then(value => {
      if (mounted) {
        setSystemReduceMotion(value);
      }
    });

    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      value => {
        setSystemReduceMotion(value);
      },
    );

    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  return override || systemReduceMotion;
};
