import { createFileRoute } from "@tanstack/react-router";

const recipient = "axterionhq@gmail.com";

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: Record<string, unknown>;

        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid request." }, { status: 400 });
        }

        // Bots commonly fill hidden fields that people never see.
        if (typeof body.website === "string" && body.website.trim()) {
          return Response.json({ ok: true });
        }

        const name = typeof body.name === "string" ? body.name.trim() : "";
        const email = typeof body.email === "string" ? body.email.trim() : "";
        const companyName = typeof body.companyName === "string" ? body.companyName.trim() : "";
        const phone = typeof body.phone === "string" ? body.phone.trim() : "";
        const service = typeof body.service === "string" ? body.service.trim() : "";
        const budget = typeof body.budget === "string" ? body.budget.trim() : "";
        const message = typeof body.message === "string" ? body.message.trim() : "";

        if (!name || !isEmail(email) || !service || message.length < 20) {
          return Response.json({ error: "Please complete all required fields." }, { status: 400 });
        }

        const apiKey = process.env.RESEND_API_KEY;
        const from = process.env.RESEND_FROM_EMAIL;

        if (!apiKey || !from) {
          console.error("Resend contact-form environment variables are missing.");
          return Response.json({ error: "The email service is not configured yet." }, { status: 503 });
        }

        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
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

        if (!emailResponse.ok) {
          console.error("Resend failed to send contact enquiry:", await emailResponse.text());
          return Response.json(
            { error: "We could not send your enquiry. Please try again shortly." },
            { status: 502 },
          );
        }

        return Response.json({ ok: true });
      },
    },
  },
});
