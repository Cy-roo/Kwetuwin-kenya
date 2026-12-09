export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST' });
  const { phone, amount, serviceName } = req.body;
  try {
    const response = await fetch(`${process.env.OPTIMAPAY_BASE_URL}/api/v2/collecto/initiate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-Key': process.env.OPTIMAPAY_API_KEY, 'X-API-Secret': process.env.OPTIMAPAY_API_SECRET },
      body: JSON.stringify({ phone, amount, reference: `KWETU-${Date.now()}`, description: serviceName, callback_url: `${process.env.SITE_URL}/api/callback` })
    });
    const data = await response.json();
    return res.status(200).json(data);
  } catch (e) { return res.status(500).json({ error: e.message }); }
}
