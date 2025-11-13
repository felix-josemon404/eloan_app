import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ApplicationRow({ application }) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>Application #{application.id}</Text>
      <Text>Status: {application.status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({ row: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' }, title: { fontWeight: '600' } });
