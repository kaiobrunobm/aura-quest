import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import './src/styles/global.css';
import { AuthProvider, useAuth } from './src/store/AuthContext';
import { LoginScreen } from './src/features/auth/screens/LoginScreen';
import { DashboardScreen } from './src/features/dashboard/screens/DashboardScreen';

const RootNavigation = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return null; // Or a splash screen
  }

  return user ? <DashboardScreen /> : <LoginScreen />;
};

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootNavigation />
        <StatusBar style="auto" />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
