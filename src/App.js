import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import SplashScreen from './screens/SplashScreen';
import RobloxLoginScreen from './screens/RobloxLoginScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import SiteLoginScreen from './screens/SiteLoginScreen';
import HomeScreen from './screens/HomeScreen';
import { storage } from './storage';
import { sessionStatus } from './api/backend';
import { colors } from './theme';

export default function App() {
  const [screen, setScreen] = useState('boot');
  const [session, setSession] = useState(null);
  const [cookie, setCookie] = useState(null);

  useEffect(() => {
    (async () => {
      const sid = await storage.get('sid');
      if (sid) {
        const st = await sessionStatus(sid);
        if (st.authenticated) { setSession({ sid, username: st.username }); setScreen('home'); return; }
      }
      setScreen('robloxlogin');
    })();
  }, []);

  const handleRobloxCookie = async ({ cookie, username, userId }) => {
    setCookie(cookie);
    setSession({ username, userId });
    await storage.set('username', username);
    setScreen('welcome');
  };

  return (
    <View style={styles.root}>
      {screen === 'boot' && <SplashScreen label="Vérification de session…" />}
      {screen === 'robloxlogin' && <RobloxLoginScreen onCookie={handleRobloxCookie} onFail={() => setScreen('robloxlogin')} />}
      {screen === 'welcome' && <WelcomeScreen username={session?.username} onDone={() => setScreen('sitelogin')} />}
      {screen === 'sitelogin' && <SiteLoginScreen cookie={cookie} onDone={() => setScreen('home')} />}
      {screen === 'home' && <HomeScreen username={session?.username} />}
    </View>
  );
}
const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: colors.bg } });