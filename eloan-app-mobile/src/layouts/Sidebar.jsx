import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Sidebar() {
  return (
    <View style={styles.container}>
      <Text>Sidebar placeholder - use navigation drawer in RN</Text>
    </View>
  );
}

const styles = StyleSheet.create({ container: { padding: 12 } });
