import { useState } from "react";

type Status = "idle" | "sending" | "saved" | "error";

const types = [
  "Website",
  "Web application",
  "Identity",
  "A complete project",
  "Something else",
];

export function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [note, setNote] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const payload = {
      name: String(data.name ?? ""),
      email: String(data.email ?? ""),
      business: String(data.business ?? ""),
      projectType: String(data.projectType ?? ""),
      message: String(data.message ?? ""),
      consent: data.consent === "on",
    };
    setStatus("sending");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("rejected");
      const key = "studio-aino-briefs";
      const prior = JSON.parse(localStorage.getItem(key) ?? "[]") as unknown[];
      localStorage.setItem(key, JSON.stringify([...prior, { ...payload, at: Date.now() }]));
      setStatus("saved");
      setNote(
        "Received on this device. Email delivery is not connected yet, so the brief stays in your browser until it is.",
      );
      form.reset();
    } catch {
      setStatus("error");
      setNote("Check the fields and try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6" noValidate={false}>
      <Field label="Name" name="name" required />
      <Field label="Email" name="email" type="email" required />
      <Field label="Business" name="business" />
      <label className="grid gap-2 text-sm text-muted">
        Project
        <select
          name="projectType"
          required
          className="h-12 border-b border-line bg-transparent text-base text-fg outline-none focus:border-accent"
          defaultValue="Website"
        >
          {types.map((type) => (
            <option key={type} value={type} className="bg-bg">
              {type}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-sm text-muted">
        Message
        <textarea
          name="message"
          required
          minLength={10}
          rows={4}
          className="resize-none border-b border-line bg-transparent py-2 text-base text-fg outline-none focus:border-accent"
        />
      </label>
      <label className="flex items-start gap-3 text-sm text-muted">
        <input name="consent" type="checkbox" required className="mt-1 size-4 accent-accent" />
        <span>Use these details only to reply to this project.</span>
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="h-12 w-fit bg-accent px-6 text-sm tracking-wide text-bg disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Start your project"}
      </button>
      {note ? (
        <p className={status === "error" ? "text-sm text-accent" : "text-sm text-ivory"} role="status">
          {note}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm text-muted">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        minLength={name === "name" ? 2 : undefined}
        className="h-12 border-b border-line bg-transparent text-base text-fg outline-none focus:border-accent"
      />
    </label>
  );
}
