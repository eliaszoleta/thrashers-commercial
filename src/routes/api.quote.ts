import { createFileRoute } from "@tanstack/react-router";

// Quote form submissions are sent from this server route (so no keys or URLs are exposed in the
// page and there are no browser CORS issues) to:
//
// 1. Clean Estimator's website-lead endpoint, which emails the owners the complete lead (every
//    answer from the form, reply-to the visitor). It recognises this site by its address: the
//    Sample Site URL / Live website / domain saved on Legacy Sisters' request in Clean Estimator's
//    Admin > Request. Nothing to configure here. Set CLEAN_ESTIMATOR_SITE_ID (the request's id)
//    in Vercel only if the site runs on an address that isn't saved there.
// 2. Optionally, a GoHighLevel "Inbound Webhook" too, if GHL_QUOTE_WEBHOOK_URL is set in Vercel.
//
// The visitor sees success if either one took the lead. If neither did, the form asks them to
// call or email instead (nothing is lost silently).
const CLEAN_ESTIMATOR_LEAD_URL = "https://www.cleanestimator.com/api/website-lead";
const DEFAULT_GHL_WEBHOOK_URL = "";

const FIELDS = [
  "first_name",
  "last_name",
  "email",
  "phone",
  "city",
  "service",
  "property_size",
  "property_size_label",
  "size_label",
  "frequency",
  "frequency_label",
  "notes",
  "page_url",
  "time_zone",
] as const;

type QuoteField = (typeof FIELDS)[number];

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

async function post(url: string, body: Record<string, unknown>) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
}

export const Route = createFileRoute("/api/quote")({
  server: {
    handlers: {
      GET: () => json(405, { ok: false, error: "Use POST." }),
      POST: async ({ request }) => {
        let input: Record<string, unknown>;
        try {
          input = (await request.json()) as Record<string, unknown>;
        } catch {
          return json(400, { ok: false, error: "Invalid request." });
        }

        // Honeypot: real visitors never see or fill this field; bots usually do.
        if (typeof input["company_website"] === "string" && input["company_website"].trim()) {
          return json(200, { ok: true });
        }

        const data = {} as Record<QuoteField, string>;
        for (const key of FIELDS) {
          const value = input[key];
          data[key] =
            typeof value === "string" ? value.trim().slice(0, key === "notes" ? 2000 : 300) : "";
        }

        if (!data.first_name || !data.phone || !/^\S+@\S+\.\S+$/.test(data.email)) {
          return json(400, {
            ok: false,
            error: "Please add your first name, phone and a valid email.",
          });
        }

        const fullName = [data.first_name, data.last_name].filter(Boolean).join(" ");
        const sizeText = data.property_size_label || data.property_size;
        let delivered = false;

        // 1. Email the owners through Clean Estimator.
        const siteHost = request.headers.get("x-forwarded-host") || new URL(request.url).host || "";
        try {
          await post(process.env["CLEAN_ESTIMATOR_LEAD_URL"] || CLEAN_ESTIMATOR_LEAD_URL, {
            ...data,
            property_size: sizeText,
            site_host: siteHost,
            site_id: process.env["CLEAN_ESTIMATOR_SITE_ID"] || undefined,
          });
          delivered = true;
        } catch (error) {
          console.error("Clean Estimator lead email failed", error);
        }

        // 2. Optional GoHighLevel webhook.
        const ghlUrl = process.env["GHL_QUOTE_WEBHOOK_URL"] || DEFAULT_GHL_WEBHOOK_URL;
        if (ghlUrl) {
          try {
            await post(ghlUrl, {
              ...data,
              full_name: fullName,
              source: "Website Quote Form",
              submitted_at: new Date().toISOString(),
              summary: `Quote request: ${data.service} | ${sizeText} | ${data.frequency} | ${data.city}. Notes: ${data.notes || "None"}`,
            });
            delivered = true;
          } catch (error) {
            console.error("GHL webhook request failed", error);
          }
        }

        if (!delivered) return json(502, { ok: false, error: "We couldn't send your request." });
        return json(200, { ok: true });
      },
    },
  },
});
