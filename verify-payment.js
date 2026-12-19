exports.handler = async (event) => {
  const { user, pass } = JSON.parse(event.body || "{}");
  const ok = user === process.env.ADMIN_USER && pass === process.env.ADMIN_PASS;
  return { statusCode: 200, body: JSON.stringify({ ok }) };
};