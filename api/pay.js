// api/pay.js - LIPWA version for Kwetu Win Kenya
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST' });

  const { phone, amount, serviceName } = req.body;

  // Format phone to +254...
  let formattedPhone = phone.toString().trim();
  if (formattedPhone.startsWith('0')) formattedPhone = '+254' + formattedPhone.slice(1);
  if (formattedPhone.startsWith('254') && !formattedPhone.startsWith('+')) formattedPhone = '+' + formattedPhone;

  try {
    const response = await fetch('https://pay.lipwa.app/api/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.LIPWA_API_KEY}`
      },
      body: JSON.stringify({
        amount: Number(amount),
        phone_number: formattedPhone,
        callback_url: `${process.env.SITE_URL}/api/callback`,
        api_ref: `KWETU-${Date.now()}`,
        description: serviceName || 'Kwetu Win Package'
      })
    });

    const data = await response.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
