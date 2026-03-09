module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.LEAD_TO_EMAIL || "hello@brinkline.net";
  const fromEmail = process.env.LEAD_FROM_EMAIL || "hello@brinkline.net";

  if (!apiKey) {
    return res.status(500).json({ error: "Missing RESEND_API_KEY" });
  }

  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  } catch (error) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }

  const required = ["full_name", "email", "phone", "company", "service_interest", "goals"];
  const missing = required.filter((key) => !String(body[key] || "").trim());

  if (missing.length > 0) {
    return res.status(400).json({ error: `Missing required fields: ${missing.join(", ")}` });
  }

  const subject = `New Brinkline lead: ${body.company}`;
  const lines = [
    "New Systems Request",
    "",
    `Name: ${body.full_name || ""}`,
    `Email: ${body.email || ""}`,
    `Phone: ${body.phone || ""}`,
    `Company: ${body.company || ""}`,
    `Service Interest: ${body.service_interest || ""}`,
    `Business Type: ${body.business_type || ""}`,
    `Monthly Lead Volume: ${body.lead_volume || ""}`,
    `Timeline: ${body.timeline || ""}`,
    `Management Preference: ${body.management_preference || ""}`,
    `CTA Source: ${body.page_source || ""}`,
    "",
    "Primary Goals:",
    `${body.goals || ""}`
  ];

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: `Brinkline <${fromEmail}>`,
      to: [toEmail],
      reply_to: body.email,
      subject,
      text: lines.join("\n")
    })
  });

  const resendData = await resendResponse.json();

  if (!resendResponse.ok) {
    console.error("Resend send failed", {
      status: resendResponse.status,
      resendData
    });
    return res.status(502).json({ error: "Email provider error", details: resendData });
  }

  console.log("Lead email sent", { id: resendData.id || null, toEmail, fromEmail });
  return res.status(200).json({ ok: true, id: resendData.id || null });
};
