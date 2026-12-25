/**
 * OWLERT transactional email helper.
 *
 * Server-side only: import this module from Route Handlers or server code,
 * never from a Client Component. The Resend API key is read from the
 * Cloudflare Worker secret named RESEND_API_KEY and is never returned.
 */

export type OwlertEmailInput = {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
};

type ResendResponse = {
  id?: string;
  message?: string;
  name?: string;
};

export async function sendOwlertEmail(
  input: OwlertEmailInput,
): Promise<{ id: string }> {
  if (typeof window !== "undefined") {
    throw new Error("OWLERT email can only be sent from server-side code.");
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Email service is not configured: RESEND_API_KEY is missing.");
  }

  if (!input.to || !input.subject || !input.html) {
    throw new Error("Recipient, subject, and HTML content are required.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "OWLERT Alerts <alerts@paxora.icu>",
      to: input.to,
      subject: input.subject,
      html: input.html,
      ...(input.text ? { text: input.text } : {}),
      ...(input.replyTo ? { reply_to: input.replyTo } : {}),
    }),
    cache: "no-store",
  });

  const result = (await response.json().catch(() => ({}))) as ResendResponse;

  if (!response.ok || !result.id) {
    // Do not include request headers or the API key in errors/logs.
    throw new Error(
      result.message || `Resend could not send the email (HTTP ${response.status}).`,
    );
  }

  return { id: result.id };
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export function buildIncidentEmail(input: {
  monitorName: string;
  monitorUrl: string;
  occurredAt: string;
  status: "down" | "recovered";
  details?: string;
}): { subject: string; html: string; text: string } {
  const recovered = input.status === "recovered";
  const heading = recovered ? "Your monitor is back online" : "Monitor outage detected";
  const safeName = escapeHtml(input.monitorName);
  const safeUrl = escapeHtml(input.monitorUrl);
  const safeTime = escapeHtml(input.occurredAt);
  const safeDetails = escapeHtml(input.details || "No additional details are available.");
  const subject = `${recovered ? "Recovered" : "Down"}: ${input.monitorName}`;

  const html = `
    <div style="margin:0;padding:32px 16px;background:#090A0B;color:#F5F2ED;font-family:Arial,sans-serif">
      <div style="max-width:560px;margin:0 auto;padding:28px;border:1px solid #292D30;border-radius:14px;background:#141619">
        <p style="margin:0 0 18px;color:#FF7626;font-weight:700;letter-spacing:2px">OWLERT</p>
        <h1 style="font-size:24px;line-height:1.3;margin:0 0 16px">${heading}</h1>
        <p style="color:#C9C7C2;margin:0 0 22px">${safeName}</p>
        <p style="margin:0 0 8px"><a href="${safeUrl}" style="color:#E9B66D">${safeUrl}</a></p>
        <p style="color:#A9A9A5;font-size:13px;margin:0 0 18px">Event time: ${safeTime}</p>
        <div style="padding:14px;border-radius:8px;background:#1D2023;color:#D8D6D1;font-size:14px">${safeDetails}</div>
        <p style="color:#888;font-size:12px;margin:24px 0 0">Always watching. Always alert.</p>
      </div>
    </div>
  `;

  const text = [
    heading,
    safeName,
    safeUrl,
    `Event time: ${input.occurredAt}`,
    input.details || "No additional details are available.",
    "OWLERT — Always watching. Always alert.",
  ].join("\\n");

  return { subject, html, text };
}
