import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {  Tesst } from './src/Tesst';
// import NextScreen, { ProfileScreen } from './src/Screen/nextScreen';
import OneScreen from './src/Screen/OneScreen';
import NextScreen from './src/Screen/nextScreen';
import OnboardingScreen from './src/Screen/onBoarding';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
      <Stack.Screen 
          name="Onboarding" 
          component={OnboardingScreen}
          options={{
            headerShown: false,
          }} 
        />
        <Stack.Screen 
          name="Home" 
          component={NextScreen}
          options={{
            headerShown: false,
          }} 
        />
        <Stack.Screen 
          name="Profile" 
          component={OneScreen} 
          options={{
            headerShown: false,
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
