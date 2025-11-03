import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, Platform } from 'react-native';
import TextIn from './src/components/TextIn';
import DisplayCalc from './src/components/DisplayCalc';
import OpButton from './src/components/OpButton';

export default function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');

  const handleOperation = (op) => {
    if (num1 === '' || num2 === '') {
      Platform.OS === 'web'
        ? window.alert('Preencha os dois números.')
        : Alert.alert('Erro', 'Preencha os dois números.');
      return;
    }

    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (op === '/' && n2 === 0) {
      Platform.OS === 'web'
        ? window.alert('Não é possível dividir por zero.')
        : Alert.alert('Erro', 'Não é possível dividir por zero.');
      return;
    }

    let res;
    switch (op) {
      case '+':
        res = n1 + n2;
        break;
      case '-':
        res = n1 - n2;
        break;
      case '*':
        res = n1 * n2;
        break;
      case '/':
        res = n1 / n2;
        break;
      default:
        return;
    }

    setResult(res);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora Simples</Text>
      <View style={styles.viewBox}>
        <TextIn num1={num1} setNum1={setNum1} num2={num2} setNum2={setNum2} />
        <View style={styles.buttonContainer}>
          <OpButton symbol="+" onPress={() => handleOperation('+')} />
          <OpButton symbol="-" onPress={() => handleOperation('-')} />
          <OpButton symbol="×" onPress={() => handleOperation('*')} />
          <OpButton symbol="÷" onPress={() => handleOperation('/')} />
        </View>
      </View>
      <DisplayCalc result={result} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'beige',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  viewBox: {
    backgroundColor: 'pink',
    width: '90%',
    maxWidth: 400,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 20,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
});
