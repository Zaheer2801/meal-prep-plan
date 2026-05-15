import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();

  const { endpoint } = req.body;
  if (endpoint) {
    const key = Buffer.from(endpoint).toString('base64').replace(/[+/=]/g, '_');
    await redis.hdel('push_subs', key);
  }
  res.json({ ok: true });
}
