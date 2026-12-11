import { trackEvent } from "@/lib/analytics";
import { CONTACT } from "@/lib/constants";

export type SendResult = "sent" | "failed";
export type FormStatus = "idle" | "sending" | SendResult;

export const HONEYPOT_FIELD = "website";

export const FORM_FAILURE_MESSAGE = `Something went wrong. Please call ${CONTACT.phone} or email ${CONTACT.email}.`;

const TRIAL_REQUESTED_KEY = "finesse-trial-requested";

export interface ContactFormPayload {
  kind: "trial" | "enquiry" | "special";
  name: string;
  email: string;
  phone?: string;
  experience?: string;
  message?: string;
  trialClass?: string;
  /** Plan key from src/lib/specials.ts, for "special" (claim a membership special). */
  plan?: string;
  source: string;
  /** Date.now() when the form mounted; the server rejects sends that come too fast. */
  startedAt: number;
  /** Cloudflare Turnstile token; empty when Turnstile is off. */
  turnstileToken?: string;
  [HONEYPOT_FIELD]?: string;
}

/** Used to suppress automatic trial prompts after this browser has requested a trial. */
export function hasRequestedTrial(): boolean {
  try {
    return Boolean(localStorage.getItem(TRIAL_REQUESTED_KEY));
  } catch {
    return false;
  }
}

function markTrialRequested() {
  try {
    localStorage.setItem(TRIAL_REQUESTED_KEY, new Date().toISOString());
  } catch {
    // Storage is optional for suppressing future prompts.
  }
}

/** Posts a form to /api/contact. "sent" only when the server confirms the email was handled. */
export async function sendContactForm(payload: ContactFormPayload): Promise<SendResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) trackEvent("generate_lead", { form_type: payload.kind });
    if (res.ok && payload.kind === "trial") markTrialRequested();
    return res.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
