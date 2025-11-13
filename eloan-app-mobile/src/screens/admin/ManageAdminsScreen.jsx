import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import api from '../../api';

export default function ManageAdminsScreen() {
  const [admins, setAdmins] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/admin/admins');
        setAdmins(res.data.admins || []);
      } catch (err) {
        console.warn(err);
      }
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manage Admins</Text>
      <FlatList
        data={admins}
        keyExtractor={(i) => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text>{item.name} — {item.email}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 20 }, row: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' } });
