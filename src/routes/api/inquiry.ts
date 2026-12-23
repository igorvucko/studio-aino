import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/inquiry")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON" }, { status: 400 });
        }
        if (!isInquiry(body)) {
          return Response.json({ error: "Check the required fields." }, { status: 400 });
        }
        return Response.json({ ok: true });
      },
    },
  },
});

function isInquiry(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const data = value as Record<string, unknown>;
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  const projectType = typeof data.projectType === "string" ? data.projectType : "";
  return (
    name.length >= 2 &&
    name.length <= 80 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    message.length >= 10 &&
    message.length <= 2000 &&
    projectType.length > 0 &&
    projectType.length <= 40 &&
    data.consent === true
  );
}
