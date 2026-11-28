# vega-roblox

Flow :
1. Splash -> vérifie session locale.
2. Si pas connecté : WebView login roblox.com.
3. App intercepte .ROBLOSECURITY via @amazon-devices/react-native-cookies.
4. Écran "Bienvenue, pseudo" + fade.
5. WebView sur https://roblox.zzzzhub.net/login.
6. Injection : textarea#cookie = cookie, click button#save.
7. Le site connecte la session (12h). Accueil.

## Backend local
cd backend && npm i && cp .env.example .env && npm start
Puis src/api/backend.js -> BACKEND = http://<TON_IP>:3000

## App
npm install
npm run doctor (vérifie la compatibilité avec le SDK Vega 2.0)
vega start