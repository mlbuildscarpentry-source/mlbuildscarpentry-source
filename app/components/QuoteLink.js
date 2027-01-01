"use client";
import { useEffect, useState } from "react";
import { readMeasurementChoice } from "./meta-measurement";

const campaign = {utm_source:"meta",utm_medium:"paid_social",utm_campaign:"spring_decks_test"};
function hrefForQuote() {
  const input = new URLSearchParams(window.location.search);
  if (Object.entries(campaign).some(([key, value]) => input.get(key) !== value)) return "/#contact";
  const query = new URLSearchParams(campaign);
  if (readMeasurementChoice() === "accepted") {
    const clickId = input.get("fbclid");
    if (clickId && /^[A-Za-z0-9_-]{1,2000}$/.test(clickId)) query.set("fbclid", clickId);
  }
  return "/?" + query + "#contact";
}
export default function QuoteLink({children,className}) {
  const [href,setHref] = useState("/#contact");
  useEffect(() => { setHref(hrefForQuote()); }, []);
  return <a className={className} href={href} onClick={(e)=> {
    if(e.button===0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.currentTarget.href=hrefForQuote();
    }
  }}>{children}</a>;
}
