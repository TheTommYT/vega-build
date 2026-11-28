import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import LoadingBar from '../components/LoadingBar';
import { colors } from '../theme';
export default function WelcomeScreen({ username, onDone }) {
  const opacity = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    const t = setTimeout(() => {
      Animated.timing(opacity, { toValue: 0, duration: 600, useNativeDriver: true }).start(() => onDone());
    }, 1600);
    return () => clearTimeout(t);
  }, []);
  return (
    <Animated.View style={[styles.wrap, { opacity }]}>
      <Text style={styles.hello}>Bienvenue,</Text>
      <Text style={styles.name}>{username}</Text>
      <LoadingBar />
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', gap: 16 },
  hello: { color: colors.muted, fontSize: 18 },
  name: { color: colors.text, fontSize: 40, fontWeight: '800' },
});