require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const sessions = require('./lib/sessions');
const roblox = require('./lib/roblox');
const app = express();
app.use(express.json());
app.use(cookieParser(process.env.SESSION_SECRET));
app.post('/api/session', async (req, res) => {
  const { robloxCookie } = req.body || {};
  if (!robloxCookie || robloxCookie.length < 100) return res.status(400).json({ error: 'bad cookie' });
  const user = await roblox.validateCookie(robloxCookie);
  if (!user) return res.status(401).json({ error: 'rejected' });
  const sid = sessions.create(robloxCookie, user);
  res.cookie('sid', sid, { httpOnly: true, sameSite: 'lax', maxAge: sessions.TTL_MS });
  res.json({ ok: true, username: user.username, userId: user.userId, sid });
});
app.get('/api/session/status', async (req, res) => {
  const sess = sessions.get(req.cookies.sid);
  if (!sess || sessions.isExpired(sess)) return res.json({ authenticated: false });
  const v = await roblox.validateCookie(sess.robloxCookie);
  if (!v) { sessions.destroy(req.cookies.sid); return res.json({ authenticated: false, reason: 'invalidated' }); }
  res.json({ authenticated: true, username: sess.username, userId: sess.userId });
});
app.listen(process.env.PORT || 3000, () => console.log('backend on', process.env.PORT || 3000));