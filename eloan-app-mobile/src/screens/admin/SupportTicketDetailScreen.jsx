import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import api from '../../api';

export default function SupportTicketDetailScreen({ route }) {
  const { ticketId } = route.params || {};
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get(`/admin/support/${ticketId}`);
        setTicket(res.data.ticket || res.data);
      } catch (err) {
        console.warn('Failed to load ticket', err?.message || err);
      }
    })();
  }, [ticketId]);

  if (!ticket) return <View style={styles.container}><Text>Loading...</Text></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{ticket.subject}</Text>
      <Text>{ticket.message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 20, marginBottom: 8 } });
