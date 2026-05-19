import { HomeScreen } from '@/features/home/screens/HomeScreen';
import { StatusBar } from 'expo-status-bar';

import './src/styles/global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <HomeScreen />
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
