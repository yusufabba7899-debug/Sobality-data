exports.handler = async (event) => {
  const { reference } = JSON.parse(event.body || "{}");
  const res = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, { headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` } });
  const data = await res.json();
  if (!data.status || data.data.status !== "success") return { statusCode: 400, body: JSON.stringify({ ok: false }) };
  return { statusCode: 200, body: JSON.stringify({ ok: true, amount: data.data.amount / 100 }) };
};