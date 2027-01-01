"use client";

import { useEffect, useRef, useState } from "react";
import { beginQuoteMeasurement, markQuoteSuccess } from "./meta-measurement";

const quoteEndpoint = "https://formspree.io/f/mnjekapn";
const productionHosts = ["mlbuildscarpentry.ca", "www.mlbuildscarpentry.ca"];

export default function ContactForm() {
  const [contact, setContact] = useState("email");
  const [isLive, setIsLive] = useState(false);
  const [previewSubmitted, setPreviewSubmitted] = useState(false);
  const [status, setStatus] = useState("idle");
  const submitting = useRef(false);
  const completed = useRef(false);

  useEffect(() => {
    setIsLive(productionHosts.includes(window.location.hostname));
  }, []);

  return (
    <form
      className="contact-form"
      action={isLive ? quoteEndpoint : undefined}
      method="POST"
      aria-busy={status === "sending"}
      onSubmit={async (event) => {
        event.preventDefault();
        if (!isLive) {
          setPreviewSubmitted(true);
          return;
        }
        if (submitting.current || completed.current) return;
        submitting.current = true;
        setStatus("sending");
        const form = event.currentTarget;
        let measurement = null;
        try { measurement = beginQuoteMeasurement(); } catch { /* optional only */ }
        try {
          const data = new FormData(form);
          const campaign = new URLSearchParams(window.location.search);
          if (measurement && campaign.get("utm_source") === "meta" && campaign.get("utm_medium") === "paid_social" && campaign.get("utm_campaign") === "spring_decks_test") {
            data.set("ad_source", "Meta paid social");
            data.set("ad_campaign", "spring_decks_test");
          }
          const response = await fetch(quoteEndpoint, {
            method: "POST",
            body: data,
            headers: { Accept: "application/json" },
          });
          const body = await response.json();
          if (!response.ok || response.redirected || !body || body.ok !== true || body.error || body.errors?.length) {
            throw new Error("Unconfirmed submission");
          }
          completed.current = true;
          setStatus("success");
          form.reset();
          setContact("email");
          try { markQuoteSuccess(measurement); } catch { /* never retry an accepted quote */ }
        } catch {
          setStatus("error");
        } finally {
          submitting.current = false;
        }
      }}
    >
      <div className="form-row">
        <label>
          Your name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Project town or neighbourhood
          <input name="location" placeholder="e.g. Orléans" required />
        </label>
      </div>

      <fieldset className="quote-contact">
        <legend>How should we get in touch?</legend>
        <div className="quote-methods">
          <label>
            <input type="radio" name="contact_method" value="email"
              checked={contact === "email"} onChange={() => setContact("email")} />
            Email
          </label>
          <label>
            <input type="radio" name="contact_method" value="phone"
              checked={contact === "phone"} onChange={() => setContact("phone")} />
            Phone
          </label>
        </div>
        {contact === "email" ? (
          <label key="email">
            Email address
            <input type="email" name="email" autoComplete="email" required />
          </label>
        ) : (
          <label key="phone">
            Phone number
            <input type="tel" name="phone" autoComplete="tel" required />
          </label>
        )}
      </fieldset>

      <label>
        Project type (optional)
        <select name="project" defaultValue="">
          <option value="">Choose a project type</option>
          <option>Renovation</option>
          <option>Addition</option>
          <option>Garage or framing</option>
          <option>Deck or outdoor structure</option>
          <option>Exterior carpentry</option>
          <option>Finish carpentry or custom millwork</option>
          <option>Other</option>
        </select>
      </label>

      <label>
        How did you hear about us? (optional)
        <select name="referral_source" defaultValue="">
          <option value="">Choose one</option>
          <option>Google Search or Maps</option>
          <option>Instagram</option>
          <option>Facebook</option>
          <option>Referral</option>
          <option>Truck or yard sign</option>
          <option>Other</option>
        </select>
      </label>

      <label>
        What are you planning?
        <textarea name="message" placeholder="A few details about the work and your timing" rows={4} required />
      </label>

      <button type="submit" disabled={status === "sending" || status === "success"}>
        {status === "sending" ? "Sending…" : "Request a Quote"}
      </button>
      {status === "success" && (
        <div className="form-note" role="status">
          <p>Thank you! Your quote request was sent.</p>
          <button type="button" className="ml-another-quote" onClick={() => {
            completed.current = false;
            setStatus("idle");
          }}>Send another request</button>
        </div>
      )}
      {status === "error" && (
        <p className="form-note" role="alert">We could not confirm your request. Your details are still here. Please try again or contact us by email if you’re unsure whether it was received.</p>
      )}

      {!isLive && (
        <p className="form-note" role="status">
          {previewSubmitted ? "Preview only. No request was sent." : "Preview only: this form won’t send an email."}
        </p>
      )}
    </form>
  );
}
