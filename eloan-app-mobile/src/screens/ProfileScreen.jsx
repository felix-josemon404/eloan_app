import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator } from 'react-native';
import api from '../api';
import UpdateProfileForm from '../components/user/UpdateProfileForm';
import ChangePasswordForm from '../components/user/ChangePasswordForm';

export default function ProfileScreen() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/users/me');
        setProfile(res.data.user || res.data);
      } catch (err) {
        console.warn('Failed to load profile', err?.message || err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <View style={styles.container}><ActivityIndicator /></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{profile?.name || 'Profile'}</Text>
      <Text>Email: {profile?.email}</Text>
      <Text>Phone: {profile?.phone}</Text>
      <View style={{ marginTop: 12 }}>
        <UpdateProfileForm />
      </View>
      <View style={{ marginTop: 12 }}>
        <ChangePasswordForm />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16 }, title: { fontSize: 20, marginBottom: 8 } });
