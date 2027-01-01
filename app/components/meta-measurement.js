// Only run in the browser, and only on the two real website hosts.
const hosts = ["mlbuildscarpentry.ca", "www.mlbuildscarpentry.ca"];
const pixelId = "1209875168159280";
const consentKey = "mlbuilds_meta_measurement_v1";
let choice = null;
let initialized = false;
let script = null;
let generation = 0;
let pending = 0;
let loadFailed = false;

export function measurementAvailable() {
  return typeof window !== "undefined" && hosts.includes(window.location.hostname)
    && /^\d{10,20}$/.test(pixelId);
}

export function readMeasurementChoice() {
  try {
    // Same consent marker, session-only fallback if persistent storage failed.
    const temporary = sessionStorage.getItem(consentKey);
    if (temporary === "accepted" || temporary === "declined") return temporary;
  } catch { /* storage can be blocked */ }
  try {
    const saved = localStorage.getItem(consentKey);
    return saved === "accepted" || saved === "declined" ? saved : null;
  } catch { return choice; }
}

function createQueue() {
  if (window.fbq) return null; // Never attach to an unexpected tracker.
  const queue = function (...args) {
    if (queue.callMethod) queue.callMethod.apply(queue, args);
    else queue.queue.push(args);
  };
  queue.push = queue;
  queue.loaded = true;
  queue.version = "2.0";
  queue.queue = [];
  window.fbq = queue;
  window._fbq = queue;
  return queue;
}

function startMeasurement() {
  if (!measurementAvailable() || choice !== "accepted" || script) return;
  const fbq = createQueue();
  if (!fbq) return;
  const currentGeneration = generation;
  const node = document.createElement("script");
  script = node;
  node.async = true;
  node.src = "https://connect.facebook.net/en_US/fbevents.js";
  node.onload = () => {
    if (choice !== "accepted" || generation !== currentGeneration || script !== node) return;
    try {
      // Never enable automatic event configuration or pass advanced-matching data.
      fbq("consent", "grant");
      fbq("set", "autoConfig", false, pixelId);
      fbq("init", pixelId);
      initialized = true;
      fbq("track", "PageView");
      const approved = pending;
      pending = 0;
      for (let i = 0; i < approved && choice === "accepted"; i++) {
        fbq("track", "Lead");
      }
    } catch { pending = 0; }
  };
  node.onerror = () => { pending = 0; loadFailed = true; };
  document.head.appendChild(node);
}

function clearMeasurementCookies() {
  // Remove our site's Meta first-party identifiers, not the user's Meta account cookies.
  for (const name of ["_fbp", "_fbc"]) {
    if (!document.cookie.split(";").some((item) => item.trim().startsWith(name + "="))) continue;
    for (const domain of ["", "; Domain=mlbuildscarpentry.ca", "; Domain=www.mlbuildscarpentry.ca"]) {
      document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax; Secure" + domain;
    }
  }
}

function stopMeasurement(reloadSafe = true) {
  pending = 0;
  const hadScript = Boolean(script);
  if (hadScript) {
    try {
      if (Array.isArray(window.fbq?.queue)) window.fbq.queue.length = 0;
      window.fbq?.("consent", "revoke");
    } catch { /* optional tracking cannot block consent or the website */ }
    script?.remove();
  }
  if (measurementAvailable()) clearMeasurementCookies();
  // Revocation pauses Meta events; reload removes any loaded third-party code/listeners.
  if (hadScript && reloadSafe) window.location.reload();
}

export function setMeasurementChoice(next, persist = true) {
  if (next !== "accepted" && next !== "declined" && next !== null) return false;
  let reloadSafe = true;
  if (persist) {
    try {
      if (next === null) localStorage.removeItem(consentKey);
      else localStorage.setItem(consentKey, next);
      try { sessionStorage.removeItem(consentKey); } catch {}
    } catch {
      try {
        if (next === null) sessionStorage.removeItem(consentKey);
        else sessionStorage.setItem(consentKey, next);
      } catch {
        // Never reload into a possibly stale stored acceptance if both writes fail.
        reloadSafe = false;
      }
    }
  }
  if (choice !== next) {
    generation += 1;
    choice = next;
  }
  if (next === "accepted") startMeasurement();
  else stopMeasurement(reloadSafe);
  return true;
}

export function isConsentStorageEvent(event) {
  return event.key === consentKey || event.key === null;
}

// Snapshot consent at the time a real submission begins. No form data is accepted.
export function beginQuoteMeasurement() {
  if (!measurementAvailable() || choice !== "accepted") return null;
  return { generation };
}

export function markQuoteSuccess(ticket) {
  if (!ticket || ticket.sent || !measurementAvailable() || choice !== "accepted"
      || ticket.generation !== generation) return;
  ticket.sent = true;
  try {
    if (initialized && window.fbq) window.fbq("track", "Lead");
    else if (script && !loadFailed) pending += 1;
  } catch { /* never change a successful quote into a tracking error */ }
}
