// api/callback.js - LIPWA callback
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST' });
  const body = req.body;
  console.log('Lipwa callback:', body);

  // Lipwa sends status = success / successful / completed
  if (body.status === 'success' || body.status === 'successful' || body.status === 'completed') {
    // Payment confirmed - unlock predictions
  }
  return res.status(200).json({ received: true });
}
