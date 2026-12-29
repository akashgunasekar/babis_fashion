"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import {
  buildWhatsAppUrl,
  formatContactEnquiryMessage,
  isWhatsAppConfigured,
} from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

const ENQUIRY_TYPES = [
  "Product Enquiry",
  "Order Enquiry",
  "Size Assistance",
  "General Enquiry",
] as const;

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  enquiryType: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  enquiryType?: string;
  message?: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    email: "",
    enquiryType: ENQUIRY_TYPES[0],
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = "Please enter your full name.";
    }
    const phoneDigits = form.phone.replace(/\D/g, "");
    if (!form.phone.trim()) {
      next.phone = "Please enter your phone number.";
    } else if (phoneDigits.length < 10) {
      next.phone = "Please enter a valid phone number (at least 10 digits).";
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.enquiryType) {
      next.enquiryType = "Please choose an enquiry type.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please enter a short message (at least 10 characters).";
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    setPrepared(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    const formatted = formatContactEnquiryMessage({
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || undefined,
      enquiryType: form.enquiryType,
      message: form.message.trim(),
    });

    trackEvent("contact_enquiry_click", {
      enquiry_type: form.enquiryType,
      source: "contact_form",
    });

    const url = buildWhatsAppUrl(formatted);
    if (url) {
      setPrepared(true);
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  if (!isWhatsAppConfigured()) {
    return <p className="border border-[var(--border)] p-8">Enquiries are closed during this preview. Please check back when the collection launches.</p>;
  }

  const inputBase =
    "w-full min-h-[48px] border-b border-[var(--border)] bg-transparent text-[15px] text-[var(--foreground)] placeholder:text-[var(--muted)]/80 focus:border-[var(--foreground)] focus:outline-none transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 lg:p-10 space-y-6"
    >
      <div>
        <p className="eyebrow text-[var(--accent)] mb-2">Direct Enquiry</p>
        <h2 className="font-editorial text-[28px] md:text-[32px] text-[var(--foreground)] leading-[1.15]">
          Send a Message
        </h2>
        <p className="mt-2 text-[14px] text-[var(--muted)] font-light">
          Submitting opens WhatsApp with your details neatly formatted — no automated submissions.
        </p>
      </div>

      {/* Full Name */}
      <div>
        <label
          htmlFor="contact-full-name"
          className="block text-[11px] uppercase tracking-[0.18em] text-[var(--foreground)] mb-1.5"
        >
          Full Name <span className="text-[var(--accent)]">*</span>
        </label>
        <input
          id="contact-full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          value={form.fullName}
          onChange={handleChange}
          placeholder="Your full name"
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "error-fullName" : undefined}
          className={inputBase}
        />
        {errors.fullName && (
          <p id="error-fullName" role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[var(--accent)]">
            <AlertCircle size={13} />
            <span>{errors.fullName}</span>
          </p>
        )}
      </div>

      {/* Phone & Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[11px] uppercase tracking-[0.18em] text-[var(--foreground)] mb-1.5"
          >
            Phone Number <span className="text-[var(--accent)]">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            className={inputBase}
          />
          {errors.phone && (
            <p id="error-phone" role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[var(--accent)]">
              <AlertCircle size={13} />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[11px] uppercase tracking-[0.18em] text-[var(--foreground)] mb-1.5"
          >
            Email <span className="text-[var(--muted)] lowercase tracking-normal">(optional)</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            className={inputBase}
          />
          {errors.email && (
            <p id="error-email" role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[var(--accent)]">
              <AlertCircle size={13} />
              <span>{errors.email}</span>
            </p>
          )}
        </div>
      </div>

      {/* Enquiry Type */}
      <div>
        <label
          htmlFor="contact-enquiry-type"
          className="block text-[11px] uppercase tracking-[0.18em] text-[var(--foreground)] mb-1.5"
        >
          Enquiry Type <span className="text-[var(--accent)]">*</span>
        </label>
        <select
          id="contact-enquiry-type"
          name="enquiryType"
          required
          value={form.enquiryType}
          onChange={handleChange}
          className={`${inputBase} cursor-pointer`}
        >
          {ENQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] uppercase tracking-[0.18em] text-[var(--foreground)] mb-1.5"
        >
          Message <span className="text-[var(--accent)]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us the style, size, or question you need help with..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "error-message" : undefined}
          className="w-full border-b border-[var(--border)] bg-transparent py-3 text-[15px] text-[var(--foreground)] placeholder:text-[var(--muted)]/80 focus:border-[var(--foreground)] focus:outline-none transition-colors resize-y"
        />
        {errors.message && (
          <p id="error-message" role="alert" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[var(--accent)]">
            <AlertCircle size={13} />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      {prepared && (
        <div
          role="status"
          className="flex items-start gap-2.5 border border-[var(--whatsapp)]/35 bg-[#F3FAF6] p-3.5 text-[13px] text-[#171512]"
        >
          <CheckCircle2 size={17} className="shrink-0 mt-0.5 text-[var(--whatsapp)]" />
          <p>Tap Send in WhatsApp to complete your enquiry. If it did not open, allow pop-ups and try again.</p>
        </div>
      )}

      <button
        type="submit"
        className="flex min-h-[52px] w-full items-center justify-center gap-2.5 bg-[var(--whatsapp)] text-white text-[12px] uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-[#126D3C] cursor-pointer"
      >
        <FaWhatsapp size={18} />
        <span>Send Enquiry via WhatsApp</span>
      </button>
    </form>
  );
}
