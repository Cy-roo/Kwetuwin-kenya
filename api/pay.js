// api/pay.js - PAYHERO version for Kwetu Win Kenya
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST' });
  try {
    const { phone, amount, serviceName } = req.body;
    if (!process.env.PAYHERO_AUTH_TOKEN) return res.status(500).json({ error: 'PAYHERO_AUTH_TOKEN missing in Vercel' });
    if (!process.env.PAYHERO_CHANNEL_ID) return res.status(500).json({ error: 'PAYHERO_CHANNEL_ID missing in Vercel' });
    let formattedPhone = phone.toString().trim();
    if (formattedPhone.startsWith('0')) formattedPhone = '254' + formattedPhone.slice(1);
    if (formattedPhone.startsWith('+')) formattedPhone = formattedPhone.slice(1);
    const response = await fetch('https://backend.payhero.co.ke/api/v2/payments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Basic ${process.env.PAYHERO_AUTH_TOKEN}` },
      body: JSON.stringify({
        amount: Number(amount),
        phone_number: formattedPhone,
        channel_id: Number(process.env.PAYHERO_CHANNEL_ID),
        provider: 'm-pesa',
        external_reference: `KWETU-${Date.now()}`,
        customer_name: 'Kwetu Win Customer',
        callback_url: `https://kwetuwin-kenya.vercel.app/api/callback`
      })
    });
    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch { data = { raw: text }; }
    return res.status(response.status).json(data);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
