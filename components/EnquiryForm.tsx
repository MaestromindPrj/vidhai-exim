"use client";

import { useState, useEffect, useRef, FormEvent } from "react";
import { createPortal } from "react-dom";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
  X,
} from "lucide-react";

const HELP_OPTIONS = [
  "EXIM Health Check",
  "Monthly EXIM Guidance & Review",
  "Part-Time Senior EXIM Management",
  "New Factory & Machinery Imports",
  "Customs Notices & HS Code Disputes",
  "Duty Deferral & Faster Clearances",
  "Mandatory Certifications",
  "Other EXIM Requirement",
];

const CALENDLY_EVENT_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL ||
  "https://calendly.com/vidhaiexim-info/30min";

interface EnquiryFormProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  formId?: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  agreed?: string;
  submit?: string;
}

interface PendingSubmission {
  name: string;
  phone: string;
  email: string;
  helpWith: string;
  requirement: string;
}

export default function EnquiryForm({
  selectedService,
  onServiceChange,
  formId = "enquiry-form",
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requirement, setRequirement] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [scheduledViaCalendly, setScheduledViaCalendly] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [calendlyLoaded, setCalendlyLoaded] = useState(false);
  const [pendingData, setPendingData] = useState<PendingSubmission | null>(
    null
  );
  const pendingRef = useRef<PendingSubmission | null>(null);
  const checkboxRef = useRef<HTMLInputElement | null>(null);

  const helpWith = HELP_OPTIONS.includes(selectedService)
    ? selectedService
    : "EXIM Health Check";

  const sendBookingEmail = async (
    payload: PendingSubmission,
    calendlyScheduled: boolean,
    calendlyEventUri?: string,
    calendlyInviteeUri?: string
  ) => {
    setIsSending(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          calendlyScheduled,
          calendlyEventUri,
          calendlyInviteeUri,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrors({
          submit:
            data.error ||
            "Your request was recorded, but we could not send the confirmation email.",
        });
      }
      setScheduledViaCalendly(calendlyScheduled);
      setShowModal(false);
      setPendingData(null);
      setSubmitted(true);
    } catch {
      setErrors({
        submit:
          "Network error while sending confirmation email. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  };

  // Listen for Calendly scheduling completion event from the embedded iframe
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (
        e.origin === "https://calendly.com" &&
        e.data?.event === "calendly.event_scheduled" &&
        pendingRef.current
      ) {
        const snapshot = pendingRef.current;
        pendingRef.current = null;
        const eventUri = e.data?.payload?.event?.uri as string | undefined;
        const inviteeUri = e.data?.payload?.invitee?.uri as string | undefined;
        void sendBookingEmail(snapshot, true, eventUri, inviteeUri);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  useEffect(() => {
    if (!showModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowModal(false);
        setPendingData(null);
        pendingRef.current = null;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showModal]);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!name.trim()) {
      newErrors.name = "Please enter your name or company name.";
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, "");
    if (!cleanPhone || cleanPhone.length < 7) {
      newErrors.phone = "Please enter a valid phone number.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!agreed) {
      newErrors.agreed =
        "Please agree to the Terms & Conditions and Privacy Policy.";
    }
    return newErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.agreed && !validationErrors.name && !validationErrors.phone && !validationErrors.email) {
        checkboxRef.current?.focus();
      }
      return;
    }
    setErrors({});

    const submission: PendingSubmission = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      helpWith,
      requirement: requirement.trim(),
    };

    pendingRef.current = submission;
    setPendingData(submission);
    setCalendlyLoaded(false);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setPendingData(null);
    pendingRef.current = null;
  };

  const handleSendWithoutCalendly = () => {
    if (!pendingData) return;
    pendingRef.current = null;
    void sendBookingEmail(pendingData, false);
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setEmail("");
    onServiceChange("EXIM Health Check");
    setRequirement("");
    setAgreed(false);
    setErrors({});
    setSubmitted(false);
    setScheduledViaCalendly(false);
    setShowModal(false);
    setPendingData(null);
    pendingRef.current = null;
  };

  const calendlyIframeUrl = pendingData
    ? (() => {
        const params = new URLSearchParams({
          embed_type: "Inline",
          hide_landing_page_details: "1",
          hide_gdpr_banner: "1",
          primary_color: "72b840",
          text_color: "2a3e72",
          name: pendingData.name,
          email: pendingData.email,
          a1: `Phone: ${pendingData.phone} | Service: ${pendingData.helpWith}${
            pendingData.requirement
              ? ` | Requirement: ${pendingData.requirement}`
              : ""
          }`,
        });
        return `${CALENDLY_EVENT_URL}?${params.toString()}`;
      })()
    : "";

  if (submitted) {
    return (
      <div
        id={formId}
        className="rounded-none border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl sm:p-8"
      >
        <div className="flex flex-col items-start gap-4 py-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-none bg-[#EAF5E8] text-[#72B840]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#2A3E72]">
              {scheduledViaCalendly
                ? "Discussion Scheduled & Request Sent"
                : "Discussion Request Received"}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Thank you, <span className="font-semibold text-slate-900">{name}</span>.
              Your request regarding{" "}
              <span className="font-semibold text-slate-900">{helpWith}</span>
              {scheduledViaCalendly
                ? " has been scheduled on Calendly, and a confirmation email with your details has been sent."
                : " has been submitted, and a confirmation email has been sent."}
            </p>
            {errors.submit && (
              <p className="mt-2 text-xs text-amber-700">{errors.submit}</p>
            )}
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="mt-2 inline-flex items-center rounded-none border-2 border-[#2A3E72] bg-[#2A3E72] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:bg-transparent hover:text-[#2A3E72]"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        id={formId}
        className="overflow-hidden rounded-none border border-slate-200 bg-white text-slate-900 shadow-2xl"
      >
        <div className="bg-[#2A3E72] px-6 py-4 text-white sm:px-7">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-white sm:text-base">
            Request Your Free EXIM Consultation
          </h2>
        </div>
        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6 sm:p-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Your Name / Company Name */}
            <div>
              <label
                htmlFor={`${formId}-name`}
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#2A3E72]"
              >
                Your Name<span className="text-red-600">*</span>
              </label>
              <input
                id={`${formId}-name`}
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors({ ...errors, name: undefined });
                }}
                placeholder="Your Name / Company Name"
                className={`w-full rounded-none border bg-slate-100 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                  errors.name
                    ? "border-red-500 focus:ring-red-200"
                    : "border-slate-300 focus:border-[#2A3E72] focus:ring-[#2A3E72]/15"
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-600">{errors.name}</p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor={`${formId}-phone`}
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#2A3E72]"
              >
                Phone Number<span className="text-red-600">*</span>
              </label>
              <input
                id={`${formId}-phone`}
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors({ ...errors, phone: undefined });
                }}
                placeholder="Your phone number"
                className={`w-full rounded-none border bg-slate-100 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                  errors.phone
                    ? "border-red-500 focus:ring-red-200"
                    : "border-slate-300 focus:border-[#2A3E72] focus:ring-[#2A3E72]/15"
                }`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Your Email */}
            <div>
              <label
                htmlFor={`${formId}-email`}
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#2A3E72]"
              >
                Your Email<span className="text-red-600">*</span>
              </label>
              <input
                id={`${formId}-email`}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                placeholder="example@gmail.com"
                className={`w-full rounded-none border bg-slate-100 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                  errors.email
                    ? "border-red-500 focus:ring-red-200"
                    : "border-slate-300 focus:border-[#2A3E72] focus:ring-[#2A3E72]/15"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            {/* What do you need help with? */}
            <div>
              <label
                htmlFor={`${formId}-help`}
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#2A3E72]"
              >
                What do you need help with?
              </label>
              <div className="relative">
                <select
                  id={`${formId}-help`}
                  value={helpWith}
                  onChange={(e) => onServiceChange(e.target.value)}
                  className="w-full appearance-none rounded-none border border-slate-300 bg-slate-100 px-3.5 py-2.5 pr-9 text-sm text-slate-900 focus:border-[#2A3E72] focus:outline-none focus:ring-2 focus:ring-[#2A3E72]/15"
                >
                  {HELP_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              </div>
            </div>
          </div>

          {/* Tell Us About Your Requirement */}
          <div>
            <label
              htmlFor={`${formId}-requirement`}
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#2A3E72]"
            >
              Tell Us About Your Requirement
            </label>
            <textarea
              id={`${formId}-requirement`}
              rows={3}
              value={requirement}
              onChange={(e) => setRequirement(e.target.value)}
              placeholder="Briefly describe your import, export, or EXIM-related requirement..."
              className="w-full resize-none rounded-none border border-slate-300 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#2A3E72] focus:outline-none focus:ring-2 focus:ring-[#2A3E72]/15"
            />
          </div>

          {/* Terms & Privacy Checkbox */}
          <div>
            <label
              className={`flex cursor-pointer items-center gap-2.5 text-xs ${
                errors.agreed ? "text-amber-800" : "text-slate-600"
              }`}
            >
              <input
                ref={checkboxRef}
                type="checkbox"
                checked={agreed}
                onChange={(e) => {
                  setAgreed(e.target.checked);
                  if (errors.agreed) setErrors({ ...errors, agreed: undefined });
                }}
                className={`h-4 w-4 shrink-0 rounded-none accent-[#72B840] focus:ring-[#72B840] ${
                  errors.agreed
                    ? "ring-2 ring-amber-500"
                    : "border-slate-300"
                }`}
              />
              <span>
                I agree to the{" "}
                <span className="font-semibold text-slate-900">
                  Terms &amp; Conditions
                </span>{" "}
                and{" "}
                <span className="font-semibold text-slate-900">
                  Privacy Policy
                </span>
                .
              </span>
            </label>
            {errors.agreed && (
              <div
                role="alert"
                className="mt-2.5 flex items-center gap-2 rounded-none border border-amber-400 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800"
              >
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                <span>
                  Please tick the Terms &amp; Conditions and Privacy Policy
                  checkbox to continue.
                </span>
              </div>
            )}
          </div>

          {errors.submit && (
            <p className="text-xs text-amber-700">{errors.submit}</p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSending}
            className="group flex w-full items-center justify-center gap-2.5 rounded-none border-2 border-[#72B840] bg-[#72B840] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:bg-transparent hover:text-[#72B840] focus:outline-none focus:ring-2 focus:ring-[#72B840] focus:ring-offset-2 focus:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Sending Confirmation...</span>
              </>
            ) : (
              <>
                <span>Book a Free 30-Minute EXIM Discussion</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </>
            )}
          </button>
        </form>
      </div>

      {/* Custom Sharp-Edged Branded Calendly Modal (rendered via portal to escape Hero z-10) */}
      {showModal &&
        pendingData &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${formId}-calendly-title`}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 sm:p-6"
            onClick={handleCloseModal}
          >
            <div
              className="flex h-[88dvh] max-h-[720px] w-full max-w-3xl flex-col overflow-hidden rounded-none border-2 border-[#2A3E72] bg-white shadow-2xl sm:h-[85dvh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Navy Header */}
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/15 bg-[#2A3E72] px-4 py-3 text-white sm:px-6 sm:py-3.5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#72B840]">
                    30-Minute Free EXIM Discussion
                  </p>
                  <h3
                    id={`${formId}-calendly-title`}
                    className="mt-0.5 text-sm font-extrabold uppercase tracking-tight text-white sm:text-lg"
                  >
                    Select Your Preferred Date &amp; Time
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">
                    {pendingData.name} &middot; {pendingData.helpWith}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label="Close scheduling modal"
                  className="rounded-none p-1.5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Embedded Calendly Calendar */}
              <div className="relative min-h-0 flex-1 bg-white">
                {!calendlyLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white text-slate-600">
                    <Loader2 className="h-7 w-7 animate-spin text-[#2A3E72]" />
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#2A3E72]">
                      Loading Available Slots...
                    </p>
                  </div>
                )}
                <iframe
                  src={calendlyIframeUrl}
                  title="Schedule a 30-Minute EXIM Discussion"
                  onLoad={() => setCalendlyLoaded(true)}
                  className="h-full w-full border-0"
                />
              </div>

              {/* Footer fallback */}
              <div className="flex shrink-0 flex-col items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3 text-center text-xs text-slate-600 sm:flex-row sm:px-6 sm:text-left">
                <span>
                  Your enquiry details are pre-filled. Pick a slot above to
                  confirm.
                </span>
                <button
                  type="button"
                  onClick={handleSendWithoutCalendly}
                  disabled={isSending}
                  className="font-bold uppercase tracking-wider text-[#2A3E72] underline underline-offset-2 transition-colors hover:text-[#72B840] disabled:opacity-50"
                >
                  {isSending
                    ? "Sending..."
                    : "Submit Enquiry Without Picking a Time"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
