(() => {
  "use strict";

  const host = location.hostname;
  if (host !== "jobee.dev" && host !== "www.jobee.dev") return;

  const settingsOnly = Boolean(document.currentScript?.hasAttribute("data-settings-only"));
  const id = "G-07SF5PW75W";
  const key = "jobee-analytics-choice-v1";
  const ttl = 180 * 24 * 60 * 60 * 1000;
  const disabledKey = "ga-disable-" + id;
  const canonical = document.querySelector('link[rel="canonical"]');
  const page = new URL(canonical?.href || location.href);
  const pageLocation = location.origin + (page.origin === location.origin ? page.pathname : location.pathname);
  let referrer = "";
  try {
    if (document.referrer) referrer = new URL(document.referrer).origin + "/";
  } catch {}

  let choice = null;
  const cookie = /^\s*(_ga(?:_[a-zA-Z0-9]+)?)=/;
  const domains = ["", "; Domain=jobee.dev", "; Domain=" + host];
  const set = (value) => {
    choice = value;
    try { localStorage.setItem(key, JSON.stringify({ value, expires: Date.now() + ttl })); } catch {}
  };
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null");
    if (saved?.expires > Date.now() && ["allow", "decline"].includes(saved.value)) choice = saved.value;
  } catch {}

  const clear = () => {
    document.cookie.split(";").forEach((part) => {
      const name = part.match(cookie)?.[1];
      if (!name) return;
      for (const domain of domains) {
        document.cookie = name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax" + domain;
      }
    });
  };
  let loaded = false;
  const start = () => {
    if (settingsOnly || loaded) return;
    window[disabledKey] = false;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function tag() { window.dataLayer.push(arguments); }
    tag("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied"
    });
    tag("js", new Date());
    tag("config", id, {
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: ttl / 1000, cookie_update: false, page_location: pageLocation, page_referrer: referrer
    });
    tag("event", "page_view", { send_to: id, page_location: pageLocation, page_referrer: referrer });
    const script = document.createElement("script");
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    script.async = true;
    document.head.append(script);
  };

  const panel = document.createElement("section");
  panel.className = "jobee-analytics-panel";
  panel.setAttribute("aria-label", "Optional website analytics");
  panel.innerHTML = '<p><strong>Optional website analytics</strong><br>We use Google Analytics to see which pages people read. You can decline and still use the whole site. <a href="/website-privacy.html">Website privacy</a></p><div class="jobee-analytics-actions"><button type="button" data-decline>Decline analytics</button><button type="button" data-allow>Allow analytics</button></div>';
  document.body.append(panel);

  const control = document.createElement("button");
  control.type = "button";
  control.className = "jobee-analytics-control";
  control.textContent = "Analytics settings";
  control.addEventListener("click", () => {
    panel.hidden = false;
    panel.querySelector("[data-decline]").focus();
  });
  (document.querySelector(".footer-bottom") || document.querySelector("footer") || document.body).append(control);

  panel.querySelector("[data-decline]").addEventListener("click", () => {
    set("decline");
    window[disabledKey] = true;
    if (loaded) window.dataLayer.push(["consent", "update", { analytics_storage: "denied" }]);
    clear();
    panel.hidden = true;
    control.focus();
  });
  panel.querySelector("[data-allow]").addEventListener("click", () => {
    set("allow");
    if (loaded) window.dataLayer.push(["consent", "update", { analytics_storage: "granted" }]);
    start();
    panel.hidden = true;
    control.focus();
  });

  panel.hidden = settingsOnly || Boolean(choice);
  if (choice === "allow") start();
  else {
    window[disabledKey] = true;
    clear();
  }
})();
