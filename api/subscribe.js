import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

export default async function handler(req, res) {
  cors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();

  const sub = req.body;
  if (!sub?.endpoint) return res.status(400).json({ error: 'Invalid subscription' });

  // Use base64 of endpoint as hash key (endpoints are long URLs)
  const key = Buffer.from(sub.endpoint).toString('base64').replace(/[+/=]/g, '_');
  await redis.hset('push_subs', { [key]: JSON.stringify(sub) });

  res.status(201).json({ ok: true });
}

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}
