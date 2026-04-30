"use client";

import { useState } from "react";

const capabilities = [
  "Die Cutting",
  "Window Components",
  "Laminating",
  "Slitting",
  "Molded Parts",
  "Butyl Tapes",
  "Extruded Parts",
  "Not Sure / Other",
];

type Status = "idle" | "submitting" | "success" | "error";

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputStyle = {
    backgroundColor: "#141a1c",
    border: "1px solid #2a3336",
    color: "#E8DCC8",
    outline: "none",
  };

  if (status === "success") {
    return (
      <div
        className="p-10 flex flex-col items-center justify-center text-center gap-4"
        style={{ backgroundColor: "#141a1c", border: "1px solid #2a3336", minHeight: 300 }}
      >
        <span className="text-3xl" style={{ color: "#2FA878" }}>✓</span>
        <h2 className="text-xl font-bold" style={{ color: "#E8DCC8" }}>
          Quote request received.
        </h2>
        <p className="text-sm max-w-sm" style={{ color: "#c8bca6" }}>
          We&apos;ll review your request and get back to you within one business day.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-xs font-semibold tracking-widest uppercase px-6 py-3 transition-opacity hover:opacity-80"
          style={{ border: "1px solid #3F4A4E", color: "#c8bca6" }}
        >
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: "#6b7a80" }}
          >
            Name *
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="Your full name"
            className="px-4 py-3 text-sm"
            style={inputStyle}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: "#6b7a80" }}
          >
            Company
          </label>
          <input
            type="text"
            name="company"
            placeholder="Company name"
            className="px-4 py-3 text-sm"
            style={inputStyle}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: "#6b7a80" }}
          >
            Email *
          </label>
          <input
            type="email"
            name="email"
            required
            placeholder="you@company.com"
            className="px-4 py-3 text-sm"
            style={inputStyle}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: "#6b7a80" }}
          >
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="(330) 000-0000"
            className="px-4 py-3 text-sm"
            style={inputStyle}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label
          className="text-xs font-semibold tracking-widest uppercase"
          style={{ color: "#6b7a80" }}
        >
          Capability Needed
        </label>
        <select
          name="capability"
          className="px-4 py-3 text-sm"
          style={inputStyle}
        >
          <option value="">Select a capability</option>
          {capabilities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label
          className="text-xs font-semibold tracking-widest uppercase"
          style={{ color: "#6b7a80" }}
        >
          Project Details *
        </label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Describe your project, materials, tolerances, quantities, and any relevant specs..."
          className="px-4 py-3 text-sm resize-none"
          style={inputStyle}
        />
      </div>

      {status === "error" && (
        <p className="text-sm" style={{ color: "#C65455" }}>
          Something went wrong. Please try again or call us directly at (330) 405-2813.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="px-8 py-4 text-sm font-semibold tracking-widest uppercase transition-opacity hover:opacity-90 disabled:opacity-50 self-start"
        style={{ backgroundColor: "#C65455", color: "#E8DCC8" }}
      >
        {status === "submitting" ? "Sending..." : "Send Quote Request"}
      </button>
    </form>
  );
}
