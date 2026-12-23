import { createFileRoute } from "@tanstack/react-router";

const recipient = "axterionhq@gmail.com";

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** Reads one submitted value as trimmed text, capped to a sensible length. */
const text = (body: Record<string, unknown>, key: string, maxLength: number) => {
  const value = body[key];
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
};

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: Record<string, unknown>;

        try {
          const parsed: unknown = await request.json();
          if (!parsed || typeof parsed !== "object") throw new Error("Expected an object.");
          body = parsed as Record<string, unknown>;
        } catch {
          return Response.json({ error: "Invalid request." }, { status: 400 });
        }

        // Bots commonly fill hidden fields that people never see.
        if (text(body, "website", 200)) {
          return Response.json({ ok: true });
        }

        const name = text(body, "name", 120).replace(/\s+/g, " ");
        const email = text(body, "email", 254);
        const companyName = text(body, "companyName", 160);
        const phone = text(body, "phone", 40);
        const service = text(body, "service", 80);
        const budget = text(body, "budget", 40);
        const message = text(body, "message", 5000);

        if (!name || !isEmail(email) || !service || message.length < 20) {
          return Response.json({ error: "Please complete all required fields." }, { status: 400 });
        }

        const apiKey = process.env["RESEND_API_KEY"];
        const from = process.env["RESEND_FROM_EMAIL"];

        if (!apiKey || !from) {
          console.error("Resend contact-form environment variables are missing.");
          return Response.json(
            { error: "The email service is not configured yet." },
            { status: 503 },
          );
        }

        const unavailable = () =>
          Response.json(
            { error: "We could not send your enquiry. Please try again shortly." },
            { status: 502 },
          );

        let emailResponse: Response;
        try {
          emailResponse = await fetch("https://api.resend.com/emails", {
            method: "POST",
            signal: AbortSignal.timeout(10_000),
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              from,
              to: [recipient],
              reply_to: email,
              subject: `New Axterion enquiry from ${name}`,
              text: [
                `Name: ${name}`,
                `Email: ${email}`,
                `Company: ${companyName || "Not provided"}`,
                `Phone: ${phone || "Not provided"}`,
                `Service: ${service}`,
                `Budget: ${budget || "Not provided"}`,
                "",
                "Message:",
                message,
              ].join("\n"),
            }),
          });
        } catch (error) {
          console.error("Could not reach Resend:", error);
          return unavailable();
        }

        if (!emailResponse.ok) {
          console.error("Resend failed to send contact enquiry:", await emailResponse.text());
          return unavailable();
        }

        return Response.json({ ok: true });
      },
    },
  },
});
