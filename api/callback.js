export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST' });
  const body = req.body;
  console.log('OptimaPay callback:', body);
  if (body.status === 'SUCCESSFUL') {
    // Payment confirmed - in real version you save to DB here
    // For now, Vercel Logs will show it worked
  }
  return res.status(200).json({ received: true });
}
