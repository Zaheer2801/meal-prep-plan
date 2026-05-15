import webpush from 'web-push';
import { Redis } from '@upstash/redis';

webpush.setVapidDetails(
  `mailto:${process.env.VAPID_EMAIL}`,
  process.env.VAPID_PUBLIC_KEY,
  process.env.VAPID_PRIVATE_KEY
);

const redis = Redis.fromEnv();

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-api-key');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();

  if (req.headers['x-api-key'] !== process.env.API_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { title, body } = req.body;
  if (!title) return res.status(400).json({ error: 'Missing title' });

  const subs = await redis.hgetall('push_subs');
  if (!subs || Object.keys(subs).length === 0) {
    return res.json({ sent: 0, message: 'No subscribers' });
  }

  const payload = JSON.stringify({ title, body: body || '' });

  const results = await Promise.allSettled(
    Object.entries(subs).map(([key, subStr]) =>
      webpush.sendNotification(JSON.parse(subStr), payload).catch(err => {
        // Tag expired subscriptions for cleanup
        if (err.statusCode === 410 || err.statusCode === 404) {
          return redis.hdel('push_subs', key);
        }
        throw err;
      })
    )
  );

  const sent = results.filter(r => r.status === 'fulfilled').length;
  res.json({ sent, total: Object.keys(subs).length });
}
