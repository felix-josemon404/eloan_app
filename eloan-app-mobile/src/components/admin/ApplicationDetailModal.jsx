import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ApplicationDetailModal({ application }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Application Details</Text>
      <Text>ID: {application?.id}</Text>
      <Text>Amount: {application?.amount_required}</Text>
    </View>
  );
}

const styles = StyleSheet.create({ container: { padding: 12 }, title: { fontSize: 18, marginBottom: 8 } });
