import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import api from '../../api';

export default function EditLoanScreen({ route, navigation }) {
  const { loanId } = route.params || {};
  const [loan, setLoan] = useState(null);
  const [loanName, setLoanName] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/admin/loans/${loanId}`);
        setLoan(res.data.loan || res.data);
        setLoanName(res.data.loan.loan_name || res.data.loan_name || '');
      } catch (err) {
        console.warn('Failed to load loan', err?.message || err);
      }
    })();
  }, [loanId]);

  const handleSave = async () => {
    try {
      await api.put(`/admin/loans/${loanId}`, { loan_name: loanName });
      navigation.goBack();
    } catch (err) {
      console.warn('Failed to save', err?.message || err);
    }
  };

  if (!loan) return <View style={styles.container}><Text>Loading...</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Loan</Text>
      <TextInput value={loanName} onChangeText={setLoanName} style={styles.input} />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 20, marginBottom: 12 }, input: { borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 10 } });
