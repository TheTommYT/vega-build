import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { colors } from '../theme';
export default function LoadingBar({ width = 260 }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(Animated.timing(anim, { toValue: 1, duration: 1100, useNativeDriver: false })).start();
  }, []);
  return (
    <View style={[styles.track, { width }]}>
      <Animated.View style={[styles.fill, { width: anim.interpolate({ inputRange: [0,1], outputRange: ['10%','100%'] }) }]} />
    </View>
  );
}
const styles = StyleSheet.create({
  track: { height: 4, backgroundColor: '#1e2228', borderRadius: 2, overflow: 'hidden' },
  fill: { height: 4, backgroundColor: colors.accent },
});