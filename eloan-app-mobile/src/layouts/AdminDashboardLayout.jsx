import React from 'react';
import { View, StyleSheet } from 'react-native';

export default function AdminDashboardLayout({ children }) {
  return <View style={styles.container}>{children}</View>;
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 8 } });
