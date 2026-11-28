import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LoadingBar from '../components/LoadingBar';
import { colors } from '../theme';
export default function SplashScreen({ label = 'Chargement…' }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Roblox TV</Text>
      <LoadingBar />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', gap: 20 },
  title: { color: colors.text, fontSize: 34, fontWeight: '700' },
  label: { color: colors.muted, fontSize: 13 },
});