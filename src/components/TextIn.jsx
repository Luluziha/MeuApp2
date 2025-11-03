import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

export default function TextIn({ num1, setNum1, num2, setNum2 }) {
  return (
    <View style={{ marginBottom: 15 }}>
      <TextInput
        style={styles.input}
        placeholder="Digite o primeiro número"
        keyboardType="numeric"
        value={num1}
        onChangeText={setNum1}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite o segundo número"
        keyboardType="numeric"
        value={num2}
        onChangeText={setNum2}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
    width: 300,
    backgroundColor: 'beige',
    textAlign: 'center',
    fontSize: 18,
  },
});
