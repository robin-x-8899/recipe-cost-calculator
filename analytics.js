(() => {
  const measurementId = "G-PWJ4MT0TFY";
  const preferenceKey = "pantry-ledger-analytics";
  const disableKey = "ga-disable-" + measurementId;
  const settings = document.querySelector("#analytics-settings");
  if (!settings) return;

  const panel = document.createElement("section");
  panel.setAttribute("aria-label", "Optional analytics");
  panel.style.cssText = "position:fixed;z-index:10;right:16px;bottom:16px;width:min(390px,calc(100% - 32px));box-sizing:border-box;background:#fffefa;color:#203a2c;padding:16px;border:1px solid #dedfd5;border-radius:12px;box-shadow:0 4px 20px #203a2c22";
  panel.innerHTML = '<strong>Optional analytics</strong><p>Allow Google Analytics to measure visits and help us improve Pantry Ledger. You can change your choice any time in Analytics settings.</p><button type="button" data-choice="allow">Allow analytics</button> <button type="button" data-choice="decline">Decline</button> <a href="/privacy.html#analytics">Privacy details</a>';
  panel.hidden = true;
  document.body.append(panel);

  let preference;
  let loaded = false;
  try { preference = localStorage.getItem(preferenceKey); } catch {}
  window[disableKey] = preference !== "allow";

  function startAnalytics() {
    window[disableKey] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer.split(/[?#]/)[0]
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.append(script);
  }

  function savePreference(choice) {
    preference = choice;
    try { localStorage.setItem(preferenceKey, choice); } catch {}
    if (choice === "allow") {
      startAnalytics();
    } else {
      window[disableKey] = true;
      for (const name of ["_ga", "_ga_" + measurementId.slice(2)]) {
        document.cookie = name + "=; Max-Age=0; Path=/";
        document.cookie = name + "=; Max-Age=0; Path=/; Domain=recipecostcalculator.de";
      }
    }
    panel.hidden = true;
    settings.setAttribute("aria-expanded", "false");
  }

  settings.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    settings.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) panel.querySelector("button").focus();
  });
  for (const button of panel.querySelectorAll("button[data-choice]")) {
    button.addEventListener("click", () => {
      savePreference(button.dataset.choice);
      settings.focus({preventScroll:true});
    });
  }
  if (preference === "allow") startAnalytics();
  if (preference !== "allow" && preference !== "decline") {
    panel.hidden = false;
    settings.setAttribute("aria-expanded", "true");
  }
})();
