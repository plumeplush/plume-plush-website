// Emails website enquiries through Resend. Used by both Vercel and Cloudflare.
const FROM = "Plume & Plush Website <no-reply@plumeplush.com>";
const TO = "anna@plumeplush.com";
const MAX_FILE = 4 * 1024 * 1024;
const FILE_TYPES = ["image/jpeg", "image/png", "application/pdf"];

// [form field, label in the email, required]
const FIELDS = [
  ["fullName", "Full name", true],
  ["company", "Company", false],
  ["email", "Email", true],
  ["phone", "Phone", true],
  ["service", "Service", true],
  ["eventDescription", "Project", true],
  ["eventDate", "Event date", true],
  ["city", "City", true],
  ["country", "Country", true],
  ["venue", "Venue", false],
];

const reply = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function toBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let text = "";
  for (let i = 0; i < bytes.length; i += 0x8000) text += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(text);
}

export async function handleEnquiry(request, apiKey) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { error: "Invalid form" });
  }

  // Hidden field that only bots fill in.
  if (form.get("website")) return reply(200, { success: true });

  const values = {};
  for (const [name, label, required] of FIELDS) {
    const value = form.get(name);
    values[name] = typeof value === "string" ? value.trim().slice(0, 5000) : "";
    if (required && !values[name]) return reply(400, { error: `${label} is required` });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return reply(400, { error: "Invalid email address" });

  const attachments = [];
  const file = form.get("file");
  if (file && typeof file !== "string" && file.size > 0) {
    if (file.size > MAX_FILE || !FILE_TYPES.includes(file.type)) {
      return reply(400, { error: "Please attach a JPG, PNG or PDF under 4 MB" });
    }
    attachments.push({ filename: file.name, content: toBase64(await file.arrayBuffer()) });
  }

  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return reply(500, { error: "Email is not configured" });
  }

  const rows = FIELDS.map(
    ([name, label]) =>
      `<tr><td style="padding:10px 20px 10px 0;color:#876f62;font-size:13px;vertical-align:top;white-space:nowrap">${label}</td>` +
      `<td style="padding:10px 0;color:#242321;font-size:15px;line-height:1.6">${escapeHtml(values[name] || "-").replace(/\r?\n/g, "<br>")}</td></tr>`
  ).join("");

  const oneLine = (s) => s.replace(/[\r\n]+/g, " ");
  const result = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: [TO],
      reply_to: values.email,
      subject: oneLine(`New Artisan Request: ${values.fullName}${values.company ? ` | ${values.company}` : ""}`).slice(0, 200),
      html: `<div style="max-width:620px;margin:0 auto;padding:32px;font-family:Helvetica,Arial,sans-serif"><h1 style="font-family:Georgia,serif;font-weight:400;color:#242321">New artisan request</h1><table style="border-collapse:collapse;width:100%">${rows}</table></div>`,
      ...(attachments.length ? { attachments } : {}),
    }),
  }).catch((error) => ({ ok: false, status: 0, text: async () => String(error) }));

  // Never tell a visitor it worked if the email was refused.
  if (!result.ok) {
    console.error("Resend refused the enquiry", result.status, await result.text());
    return reply(502, { error: "Failed to send" });
  }
  return reply(200, { success: true });
}
