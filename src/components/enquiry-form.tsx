"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { enquiry, site } from "../content/civil-judge";
import {
  attributionUrlLimit, callbackSlots, indianMobilePattern, professionalStatuses, trackingKeys, trackingValueLimit,
} from "../lib/enquiry";
import styles from "./enquiry-form.module.css";

function collectAttribution() {
  const landingPage = new URL(window.location.href);
  landingPage.hash = "";
  const attribution: Record<string, string> = {};
  for (const key of trackingKeys) {
    const value = landingPage.searchParams.get(key)?.trim();
    if (value && value.length <= trackingValueLimit) attribution[key] = value;
  }
  if (landingPage.href.length <= attributionUrlLimit) attribution.landingPage = landingPage.href;
  if (document.referrer && document.referrer.length <= attributionUrlLimit) attribution.referrer = document.referrer;
  return attribution;
}

type Feedback =
  | { kind: "pending" | "duplicate" }
  | { kind: "error"; message: string };

const feedbackText = {
  pending: "Sending your enquiry…",
  duplicate: "An enquiry with these details is already on file. There’s no need to submit it again.",
};
const networkError = "We couldn’t confirm your enquiry. Please try again shortly.";

function FormFeedback({ feedback }: { feedback: Feedback | null }) {
  return (
    <div role="status" className={feedback ? styles.feedback : undefined}>
      {feedback && (feedback.kind === "error" ? feedback.message : feedbackText[feedback.kind])}
    </div>
  );
}

export function EnquiryForm() {
  const router = useRouter();
  const [wantsCall, setWantsCall] = useState(true);
  const [slot, setSlot] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const submission = useRef<"ready" | "pending" | "done">("ready");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submission.current !== "ready") return;

    const fields = new FormData(event.currentTarget);
    const wantsAdvisorCall = fields.get("advisorCall") === "yes";
    submission.current = "pending";
    setFeedback({ kind: "pending" });

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(18_000),
        body: JSON.stringify({
          name: fields.get("fullName"),
          phone: fields.get("mobile"),
          email: fields.get("email"),
          status: fields.get("professionalStatus"),
          city: fields.get("city"),
          wantsAdvisorCall,
          preferredCallTime: wantsAdvisorCall ? fields.get("preferredTime") : "",
          consent: fields.get("consent") === "on",
          attribution: collectAttribution(),
        }),
      });
      const result = await response.json();
      if ((response.ok || response.status === 409) && result?.duplicate === true) {
        submission.current = "done";
        setFeedback({ kind: "duplicate" });
      } else if (response.ok && result?.accepted === true) {
        submission.current = "done";
        router.replace("/thank-you");
      } else {
        setFeedback({ kind: "error", message: typeof result?.error === "string" ? result.error : networkError });
      }
    } catch {
      setFeedback({ kind: "error", message: networkError });
    } finally {
      if (submission.current === "pending") submission.current = "ready";
    }
  }

  return (
    <section id="enquiry" className={styles.panel} aria-labelledby="enquiry-title">
      <h2 id="enquiry-title">{enquiry.title}</h2>
      <p className={styles.intro}>{enquiry.description}</p>
      <form method="dialog" onSubmit={submit} onChange={() => {
        if (submission.current === "pending") return;
        submission.current = "ready";
        setFeedback(null);
      }} aria-busy={feedback?.kind === "pending"}>
        <div className={styles.fields}>
          <label className={styles.full}>Full name
            <input required name="fullName" autoComplete="name" pattern=".*\S.*" />
          </label>
          <label>Mobile number
            <input required type="tel" name="mobile" autoComplete="tel" pattern={indianMobilePattern} title="Enter a 10-digit Indian mobile number, optionally starting with +91." />
          </label>
          <label>Email address
            <input required type="email" name="email" autoComplete="email" />
          </label>
          <label className={styles.profileField}>Professional status
            <select name="professionalStatus" defaultValue="" required>
              <option value="" disabled>Select your status</option>
              {professionalStatuses.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
          <label className={styles.profileField}>City
            <input required name="city" autoComplete="address-level2" pattern=".*\S.*" />
          </label>
        </div>
        <fieldset className={styles.group}>
          <legend>Would you like a free 1-on-1 call with our VLS (Academic Advisor)?</legend>
          <div className={styles.callOptions}>
            <label className={styles.choice}>
              <input type="radio" name="advisorCall" value="yes" checked={wantsCall} onChange={() => setWantsCall(true)} />
              Yes, I’d like a call
            </label>
            <label className={styles.choice}>
              <input type="radio" name="advisorCall" value="no" checked={!wantsCall} onChange={() => { setWantsCall(false); setSlot(""); }} />
              No
            </label>
          </div>
        </fieldset>
        {wantsCall && (
          <fieldset className={styles.group}>
            <legend>Preferred time to call <span>(required)</span></legend>
            <div className={styles.timeOptions}>
              {callbackSlots.map((time) => (
                <label className={styles.choice} key={time}>
                  <input required type="radio" name="preferredTime" value={time} checked={slot === time} onChange={() => setSlot(time)} />
                  {time}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <label className={styles.consent}>
          <input type="checkbox" name="consent" required />
          I agree that VLS Law Academy may contact me about this course.
        </label>
        <button className={`button ${styles.submit}`} type="submit" disabled={feedback?.kind === "pending" || feedback?.kind === "duplicate"}>
          {feedback?.kind === "pending" ? "Sending…" : "Get Course Details"}
        </button>
        <FormFeedback feedback={feedback} />
        <p className={styles.privacy}>Your details are used to respond to your enquiry. <a href={site.privacy}>Privacy Policy</a></p>
      </form>
    </section>
  );
}
