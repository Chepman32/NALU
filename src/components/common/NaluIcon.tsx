import React from 'react';
import {Platform} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

type Family = 'feather' | 'material';

interface NaluIconProps {
  family?: Family;
  name: string;
  size?: number;
  color?: string;
}

const MATERIAL_ICON_ALIASES: Record<string, string> = {
  'fish-food': 'fishbowl-outline',
  sparkles: 'star-four-points',
};

let fontsLoaded = false;

const ensureIconFontsLoaded = () => {
  if (fontsLoaded || Platform.OS !== 'ios') {
    return;
  }
  fontsLoaded = true;
  Promise.allSettled([Feather.loadFont(), MaterialCommunityIcons.loadFont()]).catch(() => {});
};

export const NaluIcon = ({
  family = 'material',
  name,
  size = 20,
  color = '#E8ECF4',
}: NaluIconProps) => {
  ensureIconFontsLoaded();

  if (family === 'feather') {
    return <Feather name={name} size={size} color={color} />;
  }

  return (
    <MaterialCommunityIcons
      name={MATERIAL_ICON_ALIASES[name] ?? name}
      size={size}
      color={color}
    />
  );
};
