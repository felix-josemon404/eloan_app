import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import api from '../../api';

export default function ManageLoansScreen({ navigation }) {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/admin/loans');
        setLoans(res.data.loans || res.data || []);
      } catch (err) {
        console.warn('Failed to load loans', err?.message || err);
      }
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manage Loans</Text>
      <Button title="Add Loan" onPress={() => navigation.navigate('AddLoan')} />
      <FlatList
        data={loans}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.loan_name}</Text>
            <Button title="Edit" onPress={() => navigation.navigate('EditLoan', { loanId: item.id })} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 20 }, row: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' }, name: { fontSize: 16 } });
