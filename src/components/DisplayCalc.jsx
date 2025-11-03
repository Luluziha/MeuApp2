import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DisplayCalc({ result }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Resultado: {result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});