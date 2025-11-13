import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import api from '../../api';

export default function ManageApplicationsScreen() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/admin/applications');
        setApplications(res.data.applications || []);
      } catch (err) {
        console.warn(err);
      }
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manage Applications</Text>
      <FlatList
        data={applications}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text>#{item.id} — {item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 20 }, row: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' } });
