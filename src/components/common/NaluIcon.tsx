import React from 'react';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

type Family = 'feather' | 'material';

interface NaluIconProps {
  family?: Family;
  name: string;
  size?: number;
  color?: string;
}

export const NaluIcon = ({
  family = 'material',
  name,
  size = 20,
  color = '#E8ECF4',
}: NaluIconProps) => {
  if (family === 'feather') {
    return <Feather name={name} size={size} color={color} />;
  }

  return <MaterialCommunityIcons name={name} size={size} color={color} />;
};
