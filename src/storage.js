let mem = {};
export const storage = {
  async get(k) { return mem[k] || null; },
  async set(k, v) { mem[k] = v; },
  async del(k) { delete mem[k]; },
};