import React, { useEffect, useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import api from '../../api';

export default function SettingsScreen() {
  const [maintenance, setMaintenance] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/settings');
        setMaintenance(res.data.maintenanceMode === 'true');
      } catch (err) {}
    })();
  }, []);

  const toggle = async (val) => {
    setMaintenance(val);
    try {
      await api.put('/admin/settings', { maintenanceMode: val ? 'true' : 'false' });
    } catch (err) {
      console.warn('Failed to save settings', err);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <View style={styles.row}>
        <Text>Maintenance Mode</Text>
        <Switch value={maintenance} onValueChange={toggle} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 20, marginBottom: 12 }, row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' } });
