
exports.handler = async (event) => {
  try {
    const { network, phone, plan_id, amount } = JSON.parse(event.body || "{}");

    if (!network || !phone || !plan_id) {
      return {
        statusCode: 400,
        body: JSON.stringify({ ok: false, message: "Network, phone and plan_id are required" }),
      };
    }

    // ClubKonnect - Buy Data
    const res = await fetch("https://www.clubkonnect.com/api/buy-data", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.CLUBKONNECT_API_KEY}`,
      },
      body: JSON.stringify({
        userid: process.env.CLUBKONNECT_USERID, // CK101297536
        network: network, // e.g MTN, GLO, AIRTEL, 9MOBILE
        phone: phone,
        plan_id: plan_id,
        amount: amount,
      }),
    });

    const data = await res.json();

    if (!data.status) {
      return {
        statusCode: 400,
        body: JSON.stringify({ ok: false, message: data.message || "Data purchase failed" }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true, message: "Data purchase successful", data: data }),
    };

  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ ok: false, message: "Server error" }),
    };
  }
};
