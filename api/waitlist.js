const TO = 'waitlist@prometheusedu.eu';
const FROM = 'Prometheus <join@notify.prometheusedu.eu>';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function textField(value, max) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'method' });
    return;
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const email = textField(body.email, 320).toLowerCase();

  if (!EMAIL_RE.test(email)) {
    res.status(400).json({ ok: false, error: 'email' });
    return;
  }

  if (body.promo_consent !== true) {
    res.status(400).json({ ok: false, error: 'consent' });
    return;
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    res.status(500).json({ ok: false, error: 'config' });
    return;
  }

  const lines = [
    `Email: ${email}`,
    `Language: ${textField(body.lang, 8)}`,
    `Role: ${textField(body.role, 40)}`,
    `Source: ${textField(body.source, 40)}`,
    `UTM source: ${textField(body.utm_source, 120)}`,
    `UTM campaign: ${textField(body.utm_campaign, 120)}`,
    `Consent: ${textField(body.consent_version, 40)}`,
    `Submitted: ${textField(body.created_at, 40)}`
  ];

  let response;
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: email,
        subject: `Waitlist: ${email}`,
        text: lines.join('\n')
      })
    });
  } catch (_err) {
    res.status(502).json({ ok: false, error: 'send' });
    return;
  }

  if (!response.ok) {
    res.status(502).json({ ok: false, error: 'send' });
    return;
  }

  res.status(200).json({ ok: true });
};
