import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';
import { colors } from '../theme';

const SITE_LOGIN = 'https://roblox.zzzzhub.net/login';

function buildInjection(cookie) {
  return `
    (function() {
      var c = ${JSON.stringify(cookie)};
      var field = document.getElementById('cookie');
      if (!field) {
        window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ ok: false, reason: 'no-field' }));
        return;
      }
      var setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
      setter.call(field, c);
      field.dispatchEvent(new Event('input', { bubbles: true }));
      field.dispatchEvent(new Event('change', { bubbles: true }));

      var btn = document.getElementById('save');
      if (btn) btn.click();
      else { var f = document.getElementById('login-form'); if (f) f.submit(); }

      window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ ok: true, cookieLen: c.length }));
    })();
    true;
  `;
}

export default function SiteLoginScreen({ cookie, onDone }) {
  const webRef = useRef(null);
  const [phase, setPhase] = useState('loading');
  return (
    <View style={styles.wrap}>
      <WebView
        ref={webRef}
        source={{ uri: SITE_LOGIN }}
        injectedJavaScript={buildInjection(cookie)}
        onLoadEnd={() => { if (phase === 'loading') setPhase('injecting'); }}
        onMessage={(e) => {
          try {
            const d = JSON.parse(e.nativeEvent.data);
            if (d.ok) { setPhase('done'); setTimeout(onDone, 800); }
            else { console.error('Injection failed:', d); }
          } catch {}
        }}
        style={styles.web}
      />
      {phase !== 'done' && (
        <View style={styles.overlay}>
          <Text style={styles.overlayText}>
            {phase === 'injecting' ? 'Connexion au site…' : 'Chargement du site…'}
          </Text>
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