import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function OpButton({ symbol, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{symbol}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    margin: 5,
    borderRadius: 8,
    minWidth: 60,
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 20,
  },
});
