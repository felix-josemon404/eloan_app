import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Button } from 'react-native';
import api from '../api';

export default function MyLoansScreen({ navigation }) {
  const [applications, setApplications] = useState([]);

  const load = async () => {
    try {
      const res = await api.get('/applications/my');
      setApplications(res.data.applications || []);
    } catch (err) {
      console.warn('Failed to load my loans', err?.message || err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Applications</Text>
      <FlatList
        data={applications}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => navigation.navigate('RepaymentSchedule', { application: item })}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>#{item.id} — {item.loan_name || item.loan_id}</Text>
              <Text>Status: {item.status}</Text>
              <Text>Amount: {item.amount_required}</Text>
            </View>
            <View>
              <Button title="Schedule" onPress={() => navigation.navigate('RepaymentSchedule', { application: item })} />
            </View>
          </TouchableOpacity>
        )}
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
});
