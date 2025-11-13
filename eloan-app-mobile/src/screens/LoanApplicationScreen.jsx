import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, Alert } from 'react-native';
import api from '../api';

export default function LoanApplicationScreen({ route, navigation }) {
  const { loan } = route.params || {};
  const [amount, setAmount] = useState(String(loan?.max_amount || ''));
  const [accountHolderName, setAccountHolderName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        loan_id: loan.id,
        amount_required: amount,
        account_holder_name: accountHolderName,
        account_number_encrypted: accountNumber,
        ifsc_code_encrypted: ifsc,
        note,
      };
      await api.post('/applications', payload);
      Alert.alert('Success', 'Application submitted');
      navigation.navigate('MyLoans');
    } catch (err) {
      console.warn('Application failed', err?.response?.data || err.message);
      Alert.alert('Error', err?.response?.data?.message || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Apply for {loan?.loan_name}</Text>
      <Text style={styles.label}>Amount</Text>
      <TextInput value={amount} onChangeText={setAmount} keyboardType="numeric" style={styles.input} />

      <Text style={styles.label}>Account holder name</Text>
      <TextInput value={accountHolderName} onChangeText={setAccountHolderName} style={styles.input} />

      <Text style={styles.label}>Account number</Text>
      <TextInput value={accountNumber} onChangeText={setAccountNumber} style={styles.input} />

      <Text style={styles.label}>IFSC code</Text>
      <TextInput value={ifsc} onChangeText={setIfsc} style={styles.input} />

      <Text style={styles.label}>Note (optional)</Text>
      <TextInput value={note} onChangeText={setNote} style={[styles.input, { height: 100 }]} multiline />

      <Button title={loading ? 'Submitting...' : 'Submit Application'} onPress={handleSubmit} disabled={loading} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 20, marginBottom: 12 },
  label: { marginTop: 8, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 6, marginBottom: 8 }
});
