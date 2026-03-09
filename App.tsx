/**
 * App.tsx — Root of the Three Owl Engineering Test app
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { CartProvider } from './src/hooks/useCart';
import MenuScreen from './src/screens/MenuScreen';
import OrderConfirmationScreen from './src/screens/OrderConfirmationScreen';
import { Order } from './src/types';

export type RootStackParamList = {
  Menu: undefined;
  OrderConfirmation: { order: Order };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: '#F7F5F0' },
              headerTintColor: '#1A1A1A',
              headerTitleStyle: { fontWeight: '700' },
            }}
          >
            <Stack.Screen
              name="Menu"
              component={MenuScreen}
              options={{ title: 'The Farmhouse Kitchen' }}
            />
            <Stack.Screen
              name="OrderConfirmation"
              component={OrderConfirmationScreen}
              options={{ title: 'Order Confirmed', headerLeft: () => null }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </SafeAreaProvider>
  );
}
