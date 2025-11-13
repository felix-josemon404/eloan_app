import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import api from '../../api';

export default function AddLoanScreen({ navigation }) {
  const [loanName, setLoanName] = useState('');

  const handleAdd = async () => {
    try {
      await api.post('/admin/loans', { loan_name: loanName });
      navigation.goBack();
    } catch (err) {
      console.warn('Add loan failed', err?.message || err);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Loan</Text>
      <TextInput placeholder="Loan name" value={loanName} onChangeText={setLoanName} style={styles.input} />
      <Button title="Create" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 10 },
});
