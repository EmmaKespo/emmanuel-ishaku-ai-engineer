//components/contact/contact-form.tsx
"use client";

import React, { useState, FormEvent, ChangeEvent } from "react";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
  website: string; // Honeypot field
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ContactApiResponse {
  success: boolean;
  message?: string;
  errors?: ContactFormErrors;
}

type SubmissionStatus = "idle" | "submitting" | "success" | "error";

const SUCCESS_MESSAGE =
  "Your message has been sent successfully. I'll get back to you soon.";
const GENERIC_ERROR_MESSAGE =
  "Sorry, your message couldn't be sent. Please try again later.";

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");

  const validateForm = (data: ContactFormData): ContactFormErrors => {
    const newErrors: ContactFormErrors = {};

    if (!data.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!data.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!data.message.trim()) {
      newErrors.message =
        "Please tell me a bit about your project or challenge.";
    }

    return newErrors;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    if (status !== "idle" && status !== "submitting") {
      setStatus("idle");
      setFeedbackMessage("");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prevent duplicate submissions
    if (status === "submitting") return;

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");
    setFeedbackMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          website: formData.website,
        }),
      });

      let data: ContactApiResponse | null = null;
      try {
        data = (await response.json()) as ContactApiResponse;
      } catch {
        data = null;
      }

      if (!response.ok || !data?.success) {
        if (response.status === 400 && data?.errors) {
          setErrors(data.errors);
          setStatus("idle");
          return;
        }

        setStatus("error");
        setFeedbackMessage(GENERIC_ERROR_MESSAGE);
        return;
      }

      setStatus("success");
      setFeedbackMessage(SUCCESS_MESSAGE);
      setFormData({ name: "", email: "", message: "", website: "" });
    } catch {
      setStatus("error");
      setFeedbackMessage(GENERIC_ERROR_MESSAGE);
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <div className="rounded-2xl border border-white/15 bg-[#2A7F82] p-6 shadow-xl sm:p-8 lg:p-10">
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isSubmitting}
        className="space-y-6"
      >
        {/* Honeypot field for basic automated spam filtering */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={handleChange}
          />
        </div>

        {/* Name Field */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-white"
          >
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            disabled={isSubmitting}
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="mt-2 block w-full rounded-lg border border-white/25 bg-[#167C80]/70 px-4 py-3 text-base text-white placeholder-white/60 transition-colors focus:border-white focus:bg-[#167C80] focus:outline-none focus:ring-2 focus:ring-white/80 disabled:cursor-not-allowed disabled:opacity-60"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-2 text-sm font-medium text-amber-200"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-white"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={isSubmitting}
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={
              errors.email ? "contact-email-error" : undefined
            }
            className="mt-2 block w-full rounded-lg border border-white/25 bg-[#167C80]/70 px-4 py-3 text-base text-white placeholder-white/60 transition-colors focus:border-white focus:bg-[#167C80] focus:outline-none focus:ring-2 focus:ring-white/80 disabled:cursor-not-allowed disabled:opacity-60"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-2 text-sm font-medium text-amber-200"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-white"
          >
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            disabled={isSubmitting}
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me about your project or business challenge..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            className="mt-2 block min-h-[140px] w-full resize-y rounded-lg border border-white/25 bg-[#167C80]/70 px-4 py-3 text-base text-white placeholder-white/60 transition-colors focus:border-white focus:bg-[#167C80] focus:outline-none focus:ring-2 focus:ring-white/80 disabled:cursor-not-allowed disabled:opacity-60"
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-2 text-sm font-medium text-amber-200"
            >
              {errors.message}
            </p>
          )}
        </div>

        {/* Submission Status Banner */}
        {status !== "idle" &&
          status !== "submitting" &&
          feedbackMessage && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-lg border px-4 py-3 text-sm leading-relaxed ${
                status === "success"
                  ? "border-emerald-300/50 bg-emerald-950/40 text-emerald-100"
                  : "border-rose-300/50 bg-rose-950/40 text-rose-100"
              }`}
            >
              {feedbackMessage}
            </div>
          )}

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center rounded-lg border border-white/25 bg-[#177E89] px-6 py-4 text-base font-semibold text-white shadow-md transition-colors duration-200 hover:bg-[#136871] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Sending Message..." : "Send Message →"}
          </button>
        </div>
      </form>
    </div>
  );
}
