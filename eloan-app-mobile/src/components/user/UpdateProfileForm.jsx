import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import api from '../../api';

export default function UpdateProfileForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/users/me');
        setName(res.data.user.name || '');
        setEmail(res.data.user.email || '');
      } catch (err) {}
    })();
  }, []);

  const handleSave = async () => {
    try {
      await api.put('/users/me', { name, email });
      alert('Saved');
    } catch (err) {
      console.warn('Failed', err?.response?.data || err.message);
    }
  };

  return (
    <View>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({ input: { borderWidth: 1, borderColor: '#ddd', padding: 8, marginBottom: 8 } });
