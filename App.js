import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { I18nManager } from 'react-native';

import { AppProvider } from './src/context/AppContext';
import { CartProvider } from './src/context/CartContext';
import CustomerNavigator from './src/navigation/CustomerNavigator';

// Force RTL layout for Arabic
I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <CartProvider>
          <NavigationContainer>
            <StatusBar style="auto" />
            <CustomerNavigator />
          </NavigationContainer>
        </CartProvider>
      </AppProvider>
    </SafeAreaProvider>
  );
}
