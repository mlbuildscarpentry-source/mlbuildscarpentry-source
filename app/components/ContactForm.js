"use client";

import { useEffect, useState } from "react";

const quoteEndpoint = "https://formspree.io/f/mnjekapn";
const productionHosts = ["mlbuildscarpentry.ca", "www.mlbuildscarpentry.ca"];

export default function ContactForm() {
  const [contact, setContact] = useState("email");
  const [isLive, setIsLive] = useState(false);
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  useEffect(() => {
    setIsLive(productionHosts.includes(window.location.hostname));
  }, []);

  return (
    <form
      className="contact-form"
      action={isLive ? quoteEndpoint : undefined}
      method="POST"
      onSubmit={(event) => {
        if (!isLive) {
          event.preventDefault();
          setPreviewSubmitted(true);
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

      <button type="submit">Request a Quote</button>

      {!isLive && (
        <p className="form-note" role="status">
          {previewSubmitted ? "Preview only. No request was sent." : "Preview only: this form won’t send an email."}
        </p>
      )}
    </form>
  );
}
