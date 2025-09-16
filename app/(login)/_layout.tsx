import React from 'react';
import { View, StyleSheet } from 'react-native';
import Login from './login';

export default function LoginLayout() {

  return (
    <View style={styles.container}>
      <Login />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1e1e2f",
  },
});