export const BACKEND = 'http://192.168.1.50:3000';
export async function pushSession(robloxCookie) {
  const r = await fetch(`${BACKEND}/api/session`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ robloxCookie }),
  });
  return r.json();
}
export async function sessionStatus(sid) {
  const r = await fetch(`${BACKEND}/api/session/status`, { headers: { Cookie: `sid=${sid}` } });
  return r.json();
}