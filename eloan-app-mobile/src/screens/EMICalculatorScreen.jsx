import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function EMICalculatorScreen() {
  const [amount, setAmount] = useState('');
  const [tenure, setTenure] = useState('');
  const [rate, setRate] = useState('');
  const [emi, setEmi] = useState(null);

  const calculate = () => {
    const P = parseFloat(amount);
    const r = parseFloat(rate) / 1200;
    const n = parseFloat(tenure);
    if (!P || !r || !n) return;
    const E = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEmi(E.toFixed(2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>EMI Calculator</Text>
      <TextInput placeholder="Amount" keyboardType="numeric" value={amount} onChangeText={setAmount} style={styles.input} />
      <TextInput placeholder="Tenure (months)" keyboardType="numeric" value={tenure} onChangeText={setTenure} style={styles.input} />
      <TextInput placeholder="Annual Rate (%)" keyboardType="numeric" value={rate} onChangeText={setRate} style={styles.input} />
      <Button title="Calculate" onPress={calculate} />
      {emi && <Text style={styles.result}>EMI: {emi}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 10 },
  result: { marginTop: 12, fontSize: 18, fontWeight: '600' },
});
