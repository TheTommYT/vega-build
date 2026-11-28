async function validateCookie(c) {
  try {
    const r = await fetch('https://users.roblox.com/v1/users/authenticated', {
      headers: { Cookie: `.ROBLOSECURITY=${c}`, 'User-Agent': 'Mozilla/5.0' },
    });
    if (!r.ok) return null;
    const d = await r.json();
    return { userId: d.id, username: d.name };
  } catch { return null; }
}
module.exports = { validateCookie };