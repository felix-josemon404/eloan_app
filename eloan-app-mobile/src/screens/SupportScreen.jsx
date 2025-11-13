import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import api from '../api';

export default function SupportScreen() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/support');
        setTickets(res.data.tickets || res.data || []);
      } catch (err) {
        console.warn('Failed to load tickets', err?.message || err);
      }
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Support Tickets</Text>
      <FlatList
        data={tickets}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.subject}>{item.subject}</Text>
            <Text>{item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, marginBottom: 12 },
  row: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  subject: { fontSize: 16, fontWeight: '600' },
});
