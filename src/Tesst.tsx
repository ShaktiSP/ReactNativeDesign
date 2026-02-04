import React from 'react';
import { View, Text, Button } from 'react-native';

export function Tesst({ navigation }:any) {
  return (
    <View>
      <Text>🏠 Home Screen</Text>
      <Button
        title="Go to Profile"
        onPress={() => navigation.navigate('Profile')}
      />
    </View>
  );
}

