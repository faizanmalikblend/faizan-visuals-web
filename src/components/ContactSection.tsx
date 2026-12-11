"use client";

import { useRef, useState } from "react";
import { CONTACT_INFO } from "@/data/portfolio";
import { Reveal } from "./Reveal";

interface ContactSectionProps {
  projectValue: string;
  onProjectChange: (nextValue: string) => void;
}

type FieldName = "name" | "email" | "project" | "message";

type FormErrors = Partial<Record<FieldName, string>>;
type TouchedState = Record<FieldName, boolean>;

const INITIAL_TOUCHED: TouchedState = {
  name: false,
  email: false,
  project: false,
  message: false,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim();
  switch (field) {
    case "name":
      return trimmed.length < 2 ? "Please enter your full name." : undefined;
    case "email":
      return !EMAIL_REGEX.test(trimmed)
        ? "Please enter a valid email address."
        : undefined;
    case "project":
      return trimmed.length < 2
        ? "Please describe the project type or format."
        : undefined;
    case "message":
      return trimmed.length < 10
        ? "Please share at least 10 characters about your footage and timeline."
        : undefined;
  }
}

export function ContactSection({
  projectValue,
  onProjectChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [touched, setTouched] = useState<TouchedState>(INITIAL_TOUCHED);
  const [errors, setErrors] = useState<FormErrors>({});
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const projectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const getFieldValue = (field: FieldName) => {
    switch (field) {
      case "name":
        return name;
      case "email":
        return email;
      case "project":
        return projectValue;
      case "message":
        return message;
    }
  };

  const handleChange = (field: FieldName, nextValue: string) => {
    if (field === "name") setName(nextValue);
    else if (field === "email") setEmail(nextValue);
    else if (field === "project") onProjectChange(nextValue);
    else setMessage(nextValue);

    if (statusMessage) setStatusMessage(null);

    if (touched[field] || errors[field]) {
      const nextErr = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const val = getFieldValue(field);
    if (val.trim().length > 0) {
      const err = validateField(field, val);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    setTouched({
      name: true,
      email: true,
      project: true,
      message: true,
    });

    const nextErrors: FormErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      project: validateField("project", projectValue),
      message: validateField("message", message),
    };
    setErrors(nextErrors);

    const firstInvalidField = (
      ["name", "email", "project", "message"] as FieldName[]
    ).find((key) => Boolean(nextErrors[key]));

    if (firstInvalidField) {
      const refMap = {
        name: nameRef,
        email: emailRef,
        project: projectRef,
        message: messageRef,
      };
      refMap[firstInvalidField].current?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          project: projectValue,
          message,
          website: honeypot,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FormErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setStatusMessage({
          type: "error",
          text:
            data.message ??
            "Something went wrong. Please email hello@faizanvisuals.com directly.",
        });
        return;
      }

      setName("");
      setEmail("");
      onProjectChange("");
      setMessage("");
      setTouched(INITIAL_TOUCHED);
      setErrors({});
      setStatusMessage({
        type: "success",
        text:
          data.message ??
          "Inquiry received — Faizan will get back to you within 24 hours.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while sending inquiry. Please try again or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-dark-outline-variant bg-dark-background py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-page-margin md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <Reveal>
              <div className="flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase tracking-widest text-dark-primary">
                    Let&apos;s Collaborate
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-background uppercase text-balance">
                    HAVE A PROJECT IN MIND?
                  </h2>
                  <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose text-pretty">
                    Tell me about your channel, brand, or upcoming campaign. I&apos;ll
                    reply with availability and a clear editing plan within 24 hours.
                  </p>
                </div>

                <div className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
                  <div className="flex items-center gap-gutter-md">
                    <span
                      className="material-symbols-outlined text-title-lg text-dark-primary"
                      aria-hidden="true"
                    >
                      mail
                    </span>
                    <div className="flex flex-col">
                      <span className="font-label text-label-sm text-dark-on-surface-variant">
                        DIRECT EMAIL
                      </span>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="font-title text-title-md text-dark-on-surface hover:text-dark-primary transition-colors duration-state-change"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="pt-gutter-sm border-t border-dark-outline-variant">
                    <a
                      href={CONTACT_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-dark-secondary hover:text-dark-on-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        chat
                      </span>
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={80}>
              <form
                id="contact-form"
                noValidate
                onSubmit={handleSubmit}
                className="flex flex-col gap-gutter-lg p-gutter-lg md:p-gutter-xl rounded-lg bg-dark-surface-container-low border border-dark-outline-variant"
              >
                {/* Honeypot anti-spam field */}
                <div className="visually-hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-sm">
                    <label
                      htmlFor="contact-name"
                      className="font-label text-label-lg text-dark-on-surface"
                    >
                      Name
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      placeholder="Your full name"
                      value={name}
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      onChange={(e) => handleChange("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
                      className={`fv-input w-full px-gutter-md py-3 rounded bg-dark-background border text-dark-on-surface placeholder-dark-on-surface-variant font-body text-body-md focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none ${
                        errors.name
                          ? "border-dark-error user-invalid-fallback"
                          : "border-dark-outline-variant"
                      }`}
                    />
                    {errors.name ? (
                      <p id="contact-name-error" className="font-body text-body-sm text-dark-error">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col gap-gutter-sm">
                    <label
                      htmlFor="contact-email"
                      className="font-label text-label-lg text-dark-on-surface"
                    >
                      Email
                    </label>
                    <div className="relative flex items-center">
                      <span
                        className="material-symbols-outlined absolute left-3 text-dark-on-surface-variant text-title-md pointer-events-none"
                        aria-hidden="true"
                      >
                        mail
                      </span>
                      <input
                        ref={emailRef}
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        inputMode="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        placeholder="you@brand.com"
                        value={email}
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        onChange={(e) => handleChange("email", e.target.value)}
                        onBlur={() => handleBlur("email")}
                        className={`fv-input w-full pl-10 pr-gutter-md py-3 rounded bg-dark-background border text-dark-on-surface placeholder-dark-on-surface-variant font-body text-body-md focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none ${
                          errors.email
                            ? "border-dark-error user-invalid-fallback"
                            : "border-dark-outline-variant"
                        }`}
                      />
                    </div>
                    {errors.email ? (
                      <p id="contact-email-error" className="font-body text-body-sm text-dark-error">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <label
                    htmlFor="contact-project"
                    className="font-label text-label-lg text-dark-on-surface"
                  >
                    Project Details
                  </label>
                  <input
                    ref={projectRef}
                    id="contact-project"
                    name="project"
                    type="text"
                    required
                    enterKeyHint="next"
                    placeholder="e.g., Weekly YouTube episodes, Brand launch reel, Podcast series"
                    value={projectValue}
                    aria-invalid={errors.project ? "true" : "false"}
                    aria-describedby={errors.project ? "contact-project-error" : undefined}
                    onChange={(e) => handleChange("project", e.target.value)}
                    onBlur={() => handleBlur("project")}
                    className={`fv-input w-full px-gutter-md py-3 rounded bg-dark-background border text-dark-on-surface placeholder-dark-on-surface-variant font-body text-body-md focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none ${
                      errors.project
                        ? "border-dark-error user-invalid-fallback"
                        : "border-dark-outline-variant"
                    }`}
                  />
                  {errors.project ? (
                    <p id="contact-project-error" className="font-body text-body-sm text-dark-error">
                      {errors.project}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <label
                    htmlFor="contact-message"
                    className="font-label text-label-lg text-dark-on-surface"
                  >
                    Message
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Share your footage volume, target timeline, and links to any style references..."
                    value={message}
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    onChange={(e) => handleChange("message", e.target.value)}
                    onBlur={() => handleBlur("message")}
                    className={`fv-input w-full px-gutter-md py-3 rounded bg-dark-background border text-dark-on-surface placeholder-dark-on-surface-variant font-body text-body-md focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none ${
                      errors.message
                        ? "border-dark-error user-invalid-fallback"
                        : "border-dark-outline-variant"
                    }`}
                  />
                  {errors.message ? (
                    <p id="contact-message-error" className="font-body text-body-sm text-dark-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-dark-secondary hover:text-dark-on-secondary disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
                  >
                    <span>{isSubmitting ? "Sending..." : "Send Inquiry"}</span>
                  </button>

                  <p
                    id="form-status"
                    role="status"
                    aria-live="polite"
                    className={`font-body text-body-sm ${
                      statusMessage?.type === "error"
                        ? "text-dark-error"
                        : "text-dark-success"
                    } ${statusMessage ? "" : "hidden"}`}
                  >
                    {statusMessage?.text ?? ""}
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
