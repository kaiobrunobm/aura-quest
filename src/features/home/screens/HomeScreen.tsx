import React from 'react';
import { View, Text } from 'react-native';
import { ScreenContent } from '@/components/ScreenContent';

export const HomeScreen = () => {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <ScreenContent title="Home" path="src/features/home/screens/HomeScreen.tsx" />
    </View>
  );
};
