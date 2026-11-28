const crypto = require('crypto');
const TTL_MS = 12 * 60 * 60 * 1000;
const store = new Map();
function create(c, u) { const sid = crypto.randomBytes(32).toString('hex'); store.set(sid, { robloxCookie: c, username: u.username, userId: u.userId, expiresAt: Date.now()+TTL_MS }); return sid; }
function get(sid) { return sid ? store.get(sid) || null : null; }
function destroy(sid) { if (sid) store.delete(sid); }
function isExpired(s) { return !s || Date.now() > s.expiresAt; }
module.exports = { TTL_MS, create, get, destroy, isExpired };