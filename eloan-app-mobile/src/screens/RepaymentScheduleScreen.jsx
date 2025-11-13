import React, { useMemo } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// Simple EMI schedule generator using amount, tenure (months) and rate (annual %)
function generateSchedule(P, rAnnual, n) {
  const r = rAnnual / 1200; // monthly rate
  if (!P || !r || !n) return [];
  const E = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const schedule = [];
  let balance = P;
  for (let i = 1; i <= n; i++) {
    const interest = balance * r;
    const principal = E - interest;
    balance = Math.max(0, balance - principal);
    schedule.push({ month: i, emi: E, principal, interest, balance: Math.max(0, balance) });
  }
  return schedule;
}

export default function RepaymentScheduleScreen({ route }) {
  const { application } = route.params || {};
  // application may contain amount_required, tenure_months or loan detail
  const amount = parseFloat(application?.amount_required || application?.amount || 0);
  const tenure = parseInt(application?.tenure_months || application?.tenure || 12, 10);
  const rate = parseFloat(application?.interest_rate || application?.rate || 12);

  const schedule = useMemo(() => generateSchedule(amount, rate, tenure), [amount, rate, tenure]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Repayment Schedule</Text>
      <Text>Amount: {amount}</Text>
      <Text>Tenure: {tenure} months</Text>
      <Text>Rate: {rate}% p.a.</Text>
      <FlatList
        data={schedule}
        keyExtractor={(i) => String(i.month)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text>Month {item.month}: EMI {item.emi.toFixed(2)}</Text>
            <Text>Principal {item.principal.toFixed(2)} | Interest {item.interest.toFixed(2)}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 20, marginBottom: 8 }, row: { padding: 8, borderBottomWidth: 1, borderColor: '#eee' } });
