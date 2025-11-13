import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Button } from 'react-native';
import api from '../api';

export default function LoanListScreen({ navigation }) {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/loans');
        setLoans(res.data.loans || res.data || []);
      } catch (err) {
        console.warn('Failed to load loans', err?.message || err);
      }
    })();
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('LoanApplication', { loan: item })}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.loan_name}</Text>
        <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
        <Text style={styles.meta}>Interest: {item.interest_rate}% • Max: {item.max_amount}</Text>
      </View>
      <View style={styles.callToAction}>
        <Button title="Apply" onPress={() => navigation.navigate('LoanApplication', { loan: item })} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Available Loans</Text>
      <FlatList
        data={loans}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, marginBottom: 12 },
  row: { padding: 12, borderWidth: 1, borderColor: '#eee', borderRadius: 6, flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 16, fontWeight: '600' },
  desc: { fontSize: 13, color: '#555', marginTop: 4 },
  meta: { fontSize: 12, color: '#888', marginTop: 6 },
  callToAction: { marginLeft: 12 }
});
