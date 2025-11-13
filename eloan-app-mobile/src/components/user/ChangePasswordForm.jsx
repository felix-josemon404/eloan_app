import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text } from 'react-native';
import api from '../../api';

export default function ChangePasswordForm() {
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');

  const handleChange = async () => {
    try {
      await api.post('/users/change-password', { oldPassword: oldPass, newPassword: newPass });
      alert('Password changed');
    } catch (err) {
      console.warn('Failed', err?.response?.data || err.message);
    }
  };

  return (
    <View>
      <Text>Change Password</Text>
      <TextInput placeholder="Old password" secureTextEntry value={oldPass} onChangeText={setOldPass} style={styles.input} />
      <TextInput placeholder="New password" secureTextEntry value={newPass} onChangeText={setNewPass} style={styles.input} />
      <Button title="Change" onPress={handleChange} />
    </View>
  );
}

const styles = StyleSheet.create({ input: { borderWidth: 1, borderColor: '#ddd', padding: 8, marginBottom: 8 } });
