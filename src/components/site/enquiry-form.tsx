"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { company, enquiryReasons, products } from "@/lib/content";
import { ArrowIcon } from "./ui";

/**
 * Enquiry form.
 *
 * There is no backend on this project yet, so submitting composes a fully
 * populated email to the company address rather than POSTing to an endpoint
 * that would silently swallow enquiries. That means it works the moment the
 * site is deployed anywhere, with nothing to configure.
 *
 * TODO: when a form handler exists (Formspree / Resend / an API route),
 * replace `handleSubmit` with a fetch to it and keep the mailto as fallback.
 */
export function EnquiryForm() {
  const searchParams = useSearchParams();
  const presetProduct = searchParams.get("product");

  const presetName = useMemo(
    () => products.find((p) => p.slug === presetProduct)?.name,
    [presetProduct],
  );

  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    reason: presetName ? enquiryReasons[0] : "",
    message: presetName ? `Enquiry regarding ${presetName}.\n\n` : "",
  });

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = `Enquiry — ${form.reason || "General"}${
      form.company ? ` — ${form.company}` : ""
    }`;
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Reason: ${form.reason}`,
      "",
      "Application details:",
      form.message,
    ].join("\n");

    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Name" required value={form.name} onChange={set("name")} />
        <Field label="Company" value={form.company} onChange={set("company")} />
        <Field
          label="Email"
          type="email"
          required
          value={form.email}
          onChange={set("email")}
        />
        <Field label="Phone" type="tel" value={form.phone} onChange={set("phone")} />
      </div>

      <div>
        <label className="label block text-mist" htmlFor="reason">
          What do you need?
        </label>
        <select
          id="reason"
          required
          value={form.reason}
          onChange={(e) => set("reason")(e.target.value)}
          className="mt-3 w-full appearance-none border-b border-line bg-transparent py-3 text-[1rem] text-ink outline-none transition-colors focus:border-accent"
        >
          <option value="" disabled>
            Select…
          </option>
          {enquiryReasons.map((reason) => (
            <option key={reason} value={reason}>
              {reason}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label block text-mist" htmlFor="message">
          The application
        </label>
        <textarea
          id="message"
          rows={5}
          required
          value={form.message}
          onChange={(e) => set("message")(e.target.value)}
          placeholder="Media, range, process temperature, environment, output required, and what's failing today."
          className="mt-3 w-full resize-none border-b border-line bg-transparent py-3 text-[1rem] text-ink outline-none transition-colors placeholder:text-mist/70 focus:border-accent"
        />
      </div>

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <button
          type="submit"
          className="group inline-flex items-center gap-2.5 rounded-full bg-cta px-6 py-3.5 text-[0.925rem] text-cta-fg transition-colors duration-300 hover:bg-cta-hover hover:text-cta-hover-fg"
        >
          Send enquiry
          <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        <AnimatePresence>
          {sent && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-[0.875rem] text-slate"
            >
              Your email app should have opened with the enquiry ready to send.
              If it didn&rsquo;t, write to{" "}
              <a href={`mailto:${company.email}`} className="link-underline text-ink">
                {company.email}
              </a>
              .
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  const id = label.toLowerCase();
  return (
    <div>
      <label className="label block text-mist" htmlFor={id}>
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-3 w-full border-b border-line bg-transparent py-3 text-[1rem] text-ink outline-none transition-colors focus:border-accent"
      />
    </div>
  );
}
