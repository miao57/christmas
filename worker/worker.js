// Cyber Romance · short-link store (Cloudflare Worker + KV)
// KV binding name (must be exactly this): CARDS
// Stores only ciphertext made in the visitor's browser (AES-GCM). The key never reaches this server.
const ALLOW_ORIGINS = ['https://cyberromance.pages.dev', 'https://cyber-romance.netlify.app'];   // the site (new and old address)
// previews of the new site (https://<hash>.cyberromance.pages.dev) and localhost for local tests are allowed too
const isAllowed = (o) => ALLOW_ORIGINS.includes(o) || /^https:\/\/[a-z0-9-]+\.cyberromance\.pages\.dev$/.test(o) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
const MAX_BYTES = 8192;            // max ciphertext text size
const TTL_SECONDS = 7 * 24 * 3600; // minimum life: 7 days
const EXPIRE_AT_MS = Date.UTC(2027, 0, 6, 15, 0, 0); // Christmas edition: links stay readable until 2027-01-07 00:00 JST, then KV deletes them
const ttlNow = () => Math.max(TTL_SECONDS, Math.floor((EXPIRE_AT_MS - Date.now()) / 1000));
const PER_MIN = 6;                 // best-effort writes per IP per minute (per Worker instance)
const hits = new Map();

const ID_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const newId = () => { const b = crypto.getRandomValues(new Uint8Array(10)); let s = ''; for (const x of b) s += ID_CHARS[x % 62]; return s; };

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get('Origin') || '';
    const okOrigin = isAllowed(origin);
    const cors = {
      'Access-Control-Allow-Origin': okOrigin ? origin : ALLOW_ORIGINS[0],
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin',
    };
    const send = (body, status = 200, type = 'application/json') => new Response(body, { status, headers: { ...cors, 'Content-Type': type, 'Cache-Control': 'no-store' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (!env.CARDS) return send('{"error":"KV binding CARDS is missing"}', 500);

    if (url.pathname === '/' || url.pathname === '') return send('Cyber Romance short links: ok', 200, 'text/plain');

    if (url.pathname === '/get' && req.method === 'GET') {
      const id = url.searchParams.get('id') || '';
      if (!/^[A-Za-z0-9]{10}$/.test(id)) return send('{"gone":true}', 404);
      const v = await env.CARDS.get(id);
      if (v === null) return send('{"gone":true}', 404);
      return send(v, 200, 'text/plain');
    }

    if (url.pathname === '/put' && req.method === 'POST') {
      if (!okOrigin) return send('{"error":"origin"}', 403);
      const ip = req.headers.get('CF-Connecting-IP') || 'x', now = Date.now();
      const arr = (hits.get(ip) || []).filter((t) => now - t < 60000);
      if (arr.length >= PER_MIN) return send('{"error":"slow down"}', 429);
      arr.push(now); hits.set(ip, arr); if (hits.size > 2000) hits.clear();
      const len = +(req.headers.get('Content-Length') || 0);
      if (len > MAX_BYTES + 64) return send('{"error":"too large"}', 413);
      const body = (await req.text()).trim();
      if (!body || body.length > MAX_BYTES || !/^[A-Za-z0-9_-]+$/.test(body)) return send('{"error":"bad body"}', 400);
      let id = newId();
      if ((await env.CARDS.get(id)) !== null) id = newId();
      await env.CARDS.put(id, body, { expirationTtl: ttlNow() });
      return send(JSON.stringify({ id }));
    }
    return send('{"error":"not found"}', 404);
  },
};
