"use client";

import { useEffect, useRef, useState } from "react";
import { measurementAvailable, readMeasurementChoice, setMeasurementChoice, isConsentStorageEvent } from "./meta-measurement";

const preferenceEvent = "mlbuilds:measurement-preferences";

export function MeasurementPreferences() {
  const [available, setAvailable] = useState(false);
  useEffect(() => { setAvailable(measurementAvailable()); }, []);
  if (!available) return null;
  return <button type="button" className="ml-privacy-preferences" onClick={() => {
    window.dispatchEvent(new Event(preferenceEvent));
  }}>Ad measurement preferences</button>;
}

export default function MetaConsent() {
  const [available, setAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(null);
  const acceptRef = useRef(null);
  const returnFocus = useRef(null);

  useEffect(() => {
    if (!measurementAvailable()) return;
    const stored = readMeasurementChoice();
    setAvailable(true);
    setChoice(stored);
    setOpen(stored === null);
    setMeasurementChoice(stored, false);
    const handlePreferences = () => {
      returnFocus.current = document.activeElement;
      setOpen(true);
      requestAnimationFrame(() => acceptRef.current?.focus());
    };
    const handleStorage = (event) => {
      if (!isConsentStorageEvent(event)) return;
      const saved = readMeasurementChoice();
      setChoice(saved);
      setOpen(saved === null);
      setMeasurementChoice(saved, false);
    };
    window.addEventListener(preferenceEvent, handlePreferences);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener(preferenceEvent, handlePreferences);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const decide = (next) => {
    setMeasurementChoice(next);
    setChoice(next);
    setOpen(false);
    returnFocus.current?.focus();
  };

  if (!available || !open) return null;
  return (
    <aside className="ml-consent" aria-labelledby="ml-consent-heading">
      <div>
        <h2 id="ml-consent-heading">Optional ad measurement</h2>
        <p>With your permission, Meta (Facebook and Instagram) receives website activity, including page visits and a record of a successful quote request, plus browser details such as IP address and cookie identifiers. This helps us measure ads; Meta may also use it for ad measurement and personalization. We do not send your quote form contact details to Meta.</p>
        <p>You may decline without affecting the website or quote requests.{choice === "accepted" ? " Declining now refreshes this page." : ""} Change your choice anytime using Ad measurement preferences in the footer.</p>
      </div>
      <div className="ml-consent-actions">
        <button type="button" onClick={() => decide("declined")}>Decline</button>
        <button ref={acceptRef} type="button" onClick={() => decide("accepted")}>Accept</button>
      </div>
    </aside>
  );
}
