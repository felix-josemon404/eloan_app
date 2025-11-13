import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function RepaymentScheduleModal({ schedule }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Repayment Schedule</Text>
      {schedule?.map((s, idx) => (
        <Text key={idx}>{s}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ container: { padding: 12 }, title: { fontSize: 18, marginBottom: 8 } });
