import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
export default function HomeScreen({ username }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Roblox TV</Text>
      <Text style={styles.sub}>Connecté : {username || 'invité'}</Text>
      <Text style={styles.hint}>Catalogue à venir — Phase 2.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', gap: 12 },
  title: { color: colors.text, fontSize: 32, fontWeight: '700' },
  sub: { color: colors.ok, fontSize: 16 },
  hint: { color: colors.muted, fontSize: 13 },
});