const RELEASES_BASE_URL = "https://github.com/ghostproxyapp/ghostproxyapp.github.io/releases/download/v15.1.0";

const BUILDS = {
  arm64: {
    title: "Android 64-bit: GhostProxy-Fenix-arm64.apk (120.4 MB)",
    file: "GhostProxy-Fenix-arm64.apk",
    buttonText: "Download APK",
    sha256: "98CD1FCB39B059CC40061398A5CC443C96DE9A214134BAD879B846475691885A",
    note: "Recommended for Redmi, Samsung, Pixel, and most Android 9+ phones (v15.1)."
  },
  arm32: {
    title: "Android 32-bit: GhostProxy-Fenix-arm.apk (116.1 MB)",
    file: "GhostProxy-Fenix-arm.apk",
    buttonText: "Download APK",
    sha256: "70B6534691A88C3B70464994D2C30DED05EEFB5386D28007D5A52F9CAAC535C9",
    note: "For 32-bit Android 9+ devices or older budget phones (v15.1)."
  },
  win64: {
    title: "Windows Desktop: GhostProxy.exe (75.2 MB)",
    file: "GhostProxy.exe",
    buttonText: "Download EXE",
    sha256: "E1474BCFC6A4B0F883B1CABDD90D29062EA9F3C1A1DF73A86FF80E72B80BD0F2",
    note: "Run multiple isolated browser windows side by side on Windows 10 and 11 (v15.1)."
  }
};

const HERO_PROFILES = [
  {
    url: "cringleford.uk",
    badge: "SOCKS5 Active",
    tz: "Europe/London",
    gps: "52.6071, 1.2423",
    fp: "Native Mobile",
    foot: "Storage, cookies, and proxy stay inside this profile only."
  },
  {
    url: "newyork.us",
    badge: "GPS Pinned",
    tz: "America/New_York",
    gps: "40.7506, -73.9971",
    fp: "Native Mobile",
    foot: "Virtual GPS pin and browser clock automatically match ZIP 10001."
  },
  {
    url: "frankfurt.de",
    badge: "Desktop Active",
    tz: "Europe/Berlin",
    gps: "50.1109, 8.6821",
    fp: "Windows 11",
    foot: "Multiple desktop profiles run side by side without sharing data."
  }
];

const FEATURE_TABS = {
  proxy: {
    points: [
      {
        title: "HTTP and SOCKS5 support",
        body: "Paste host:port:user:pass once without browser login popups interrupting pages."
      },
      {
        title: "Pre-launch IP verification",
        body: "Checks the exit IP and pauses startup if a proxy drops instead of exposing your real connection."
      },
      {
        title: "In-browser link handling",
        body: "Web redirects stay inside your active profile tab rather than jumping out to external apps."
      }
    ],
    vTitle: "Connection check",
    vTag: "Exit verified",
    vRows: [
      ["Proxy tunnel", "SOCKS5 (Authenticated)"],
      ["Detected city", "London, United Kingdom"],
      ["Timezone sync", "Europe/London"]
    ],
    vFoot: "Pages stay aligned with your proxy’s location and local time."
  },
  gps: {
    points: [
      {
        title: "Address and postal search",
        body: "Search any street address or ZIP code, or enter exact latitude and longitude coordinates."
      },
      {
        title: "Interactive street map",
        body: "Zoom straight into the street view and tap anywhere to drop a steady GPS pin."
      },
      {
        title: "Auto-matched timezone",
        body: "Sync browser clock and language to match your chosen pin when working across regions."
      }
    ],
    vTitle: "Virtual GPS pin",
    vTag: "ZIP 10001",
    vRows: [
      ["Street pin", "40.75065, -73.99712"],
      ["Map clock", "America/New_York"],
      ["Browser location", "Matches pin cleanly"]
    ],
    vFoot: "Optional per profile — leave automatic or override with an exact spot."
  },
  profiles: {
    points: [
      {
        title: "Clean device profiles",
        body: "Each slot carries its own cookies, cache, screen metrics, and native browser signals."
      },
      {
        title: "One device per code",
        body: "Standard codes lock to one device and recover cleanly by email after an app reinstall."
      },
      {
        title: "All traffic stays on your device",
        body: "Proxies and web pages connect directly from your device without touching central servers."
      }
    ],
    vTitle: "Profile storage",
    vTag: "Isolated",
    vRows: [
      ["Profile 1", "Saved logins & UK proxy"],
      ["Profile 2", "Saved logins & US proxy"],
      ["Email recovery", "Linked to this device"]
    ],
    vFoot: "Switching profiles keeps accounts separated from one session to the next."
  }
};

function releaseUrl(file) {
  return `${RELEASES_BASE_URL}/${file}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (header) {
    const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", syncHeader, { passive: true });
    syncHeader();
  }

  // Hero animated profile switcher
  const heroBtns = Array.from(document.querySelectorAll("[data-hero-index]"));
  const heroCard = document.getElementById("heroCard");
  const heroStage = document.getElementById("heroStage");
  const heroUrl = document.getElementById("heroUrl");
  const heroBadge = document.getElementById("heroBadge");
  const heroTz = document.getElementById("heroTz");
  const heroGps = document.getElementById("heroGps");
  const heroFp = document.getElementById("heroFp");
  const heroFoot = document.getElementById("heroFoot");
  let heroIdx = 0;
  let heroTimer = null;

  function showHeroProfile(index, immediate = false) {
    const data = HERO_PROFILES[index];
    if (!data || !heroCard) return;
    heroIdx = index;
    heroBtns.forEach((b, i) => {
      const active = i === index;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
      const st = b.querySelector(".rail-state");
      if (st) st.textContent = active ? "Active" : "Ready";
    });

    const applyData = () => {
      if (heroUrl) heroUrl.textContent = data.url;
      if (heroBadge) heroBadge.textContent = data.badge;
      if (heroTz) heroTz.textContent = data.tz;
      if (heroGps) heroGps.textContent = data.gps;
      if (heroFp) heroFp.textContent = data.fp;
      if (heroFoot) heroFoot.textContent = data.foot;
    };

    if (immediate || reducedMotion) {
      applyData();
      return;
    }

    heroCard.classList.add("is-switching");
    window.setTimeout(() => {
      applyData();
      heroCard.classList.remove("is-switching");
    }, 180);
  }

  function startHeroCycle() {
    if (reducedMotion || heroTimer) return;
    heroTimer = window.setInterval(() => {
      showHeroProfile((heroIdx + 1) % HERO_PROFILES.length);
    }, 3600);
  }

  function stopHeroCycle() {
    if (heroTimer) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  heroBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      stopHeroCycle();
      const idx = Number(btn.getAttribute("data-hero-index")) || 0;
      showHeroProfile(idx);
    });
  });

  if (heroStage) {
    heroStage.addEventListener("mouseenter", stopHeroCycle);
    heroStage.addEventListener("mouseleave", startHeroCycle);
  }
  startHeroCycle();

  // Download platform tabs
  const buildTabs = Array.from(document.querySelectorAll("[data-build-tab]"));
  const pickerResult = document.getElementById("pickerResult");
  const pickedTitle = document.getElementById("pickedTitle");
  const pickedNote = document.getElementById("pickedNote");
  const pickedDownload = document.getElementById("pickedDownload");
  const pickedCopyHash = document.getElementById("pickedCopyHash");
  const copyFeedback = document.getElementById("copyFeedback");
  let activeBuildKey = "arm64";

  function selectBuild(key) {
    const spec = BUILDS[key] || BUILDS.arm64;
    activeBuildKey = key;
    buildTabs.forEach((t) => t.setAttribute("aria-selected", t.getAttribute("data-build-tab") === key ? "true" : "false"));

    const applyBuild = () => {
      if (pickedTitle) pickedTitle.textContent = spec.title;
      if (pickedNote) pickedNote.textContent = spec.note;
      if (pickedDownload) {
        pickedDownload.setAttribute("href", releaseUrl(spec.file));
        pickedDownload.setAttribute("download", spec.file);
        pickedDownload.textContent = spec.buttonText;
      }
      if (copyFeedback) copyFeedback.textContent = "";
    };

    if (reducedMotion || !pickerResult) {
      applyBuild();
      return;
    }
    pickerResult.classList.add("is-switching");
    window.setTimeout(() => {
      applyBuild();
      pickerResult.classList.remove("is-switching");
    }, 140);
  }

  buildTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectBuild(tab.getAttribute("data-build-tab")));
  });

  if (pickedCopyHash) {
    pickedCopyHash.addEventListener("click", async () => {
      const spec = BUILDS[activeBuildKey];
      if (!spec || !copyFeedback) return;
      const orig = pickedCopyHash.textContent;
      pickedCopyHash.disabled = true;
      pickedCopyHash.textContent = "Copying…";
      try {
        await navigator.clipboard.writeText(spec.sha256);
        copyFeedback.classList.remove("is-error");
        copyFeedback.textContent = `Copied SHA-256: ${spec.sha256}`;
      } catch (_) {
        copyFeedback.classList.add("is-error");
        copyFeedback.textContent = `SHA-256: ${spec.sha256}`;
      } finally {
        pickedCopyHash.disabled = false;
        pickedCopyHash.textContent = orig;
      }
    });
  }

  // Feature tabs
  const featureTabs = Array.from(document.querySelectorAll("[data-feature-tab]"));
  const featureStage = document.getElementById("featureStage");
  const featurePoints = document.getElementById("featurePoints");
  const fvTitle = document.getElementById("fvTitle");
  const fvTag = document.getElementById("fvTag");
  const fvRows = document.getElementById("fvRows");
  const fvFoot = document.getElementById("fvFoot");

  function selectFeature(key) {
    const spec = FEATURE_TABS[key];
    if (!spec) return;
    featureTabs.forEach((t) => t.setAttribute("aria-selected", t.getAttribute("data-feature-tab") === key ? "true" : "false"));

    const applyFeature = () => {
      if (featurePoints) {
        featurePoints.innerHTML = spec.points
          .map((p) => `<article class="feature-point"><h3>${p.title}</h3><p>${p.body}</p></article>`)
          .join("");
      }
      if (fvTitle) fvTitle.textContent = spec.vTitle;
      if (fvTag) fvTag.textContent = spec.vTag;
      if (fvRows) {
        fvRows.innerHTML = spec.vRows
          .map(([k, v]) => `<div class="session-row"><span class="session-k">${k}</span><span class="session-v">${v}</span></div>`)
          .join("");
      }
      if (fvFoot) fvFoot.textContent = spec.vFoot;
    };

    if (reducedMotion || !featureStage) {
      applyFeature();
      return;
    }
    featureStage.classList.add("is-switching");
    window.setTimeout(() => {
      applyFeature();
      featureStage.classList.remove("is-switching");
    }, 170);
  }

  featureTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectFeature(tab.getAttribute("data-feature-tab")));
  });

  // Automated NOWPayments Crypto Checkout (300+ coins via Supabase Edge Function)
  const NOWPAYMENTS_CHECKOUT_URL = "https://rfvuueqlrhbdjmorhjkv.supabase.co/functions/v1/nowpayments-checkout";
  const PLANS = {
    "30d": { id: "30d", title: "30-Day Access ($5 USD)", days: 30 },
    "60d": { id: "60d", title: "60-Day Access ($9 USD)", days: 60 },
  };
  const STORAGE_KEY = "ghostproxy_checkout_state";
  let selectedPlanId = "30d";
  let currentOrder = null;
  let gwPollTimer = null;

  const planCards = Array.from(document.querySelectorAll("[data-plan-card]"));
  const buyBtns = Array.from(document.querySelectorAll("[data-buy-plan]"));
  const stepForm = document.getElementById("checkoutStepForm");
  const stepGateway = document.getElementById("checkoutStepGateway");
  const stepDone = document.getElementById("checkoutStepDone");
  const planHeading = document.getElementById("checkoutPlanHeading");
  const emailInput = document.getElementById("buyerEmail");
  const emailErr = document.getElementById("emailError");
  const startBtn = document.getElementById("startCheckoutBtn");
  const gwOrderLabel = document.getElementById("gwOrderLabel");
  const gwAmountTag = document.getElementById("gwAmountTag");
  const openNowPayLink = document.getElementById("openNowPayLink");
  const checkNowPayBtn = document.getElementById("checkNowPayBtn");
  const resetGwOrderBtn = document.getElementById("resetGwOrderBtn");
  const gwFeedback = document.getElementById("gwFeedback");
  const issuedCodeEl = document.getElementById("issuedCodeValue");
  const doneDaysTag = document.getElementById("doneDaysTag");
  const copyCodeBtn = document.getElementById("copyIssuedCodeBtn");
  const codeCopyFeedback = document.getElementById("codeCopyFeedback");
  const buyAnotherBtn = document.getElementById("buyAnotherBtn");
  const lookupDetails = document.getElementById("lookupOrderDetails");
  const lookupRefInput = document.getElementById("lookupOrderRef");
  const lookupEmailInput = document.getElementById("lookupOrderEmail");
  const lookupOrderBtn = document.getElementById("lookupOrderBtn");
  const lookupFeedback = document.getElementById("lookupOrderFeedback");

  function saveDraft(stateObj) {
    try {
      if (!stateObj) window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stateObj));
    } catch (_) {}
  }

  function loadDraft() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function setPlan(planId) {
    const p = PLANS[planId] || PLANS["30d"];
    selectedPlanId = p.id;
    planCards.forEach((c) => c.classList.toggle("is-selected", c.getAttribute("data-plan-card") === p.id));
    if (planHeading) planHeading.textContent = p.title;
  }
  setPlan("30d");

  function stopGatewayPoll() {
    if (gwPollTimer) {
      window.clearInterval(gwPollTimer);
      gwPollTimer = null;
    }
  }

  function showCheckoutStep(which) {
    if (stepForm) stepForm.hidden = which !== "form";
    if (stepGateway) stepGateway.hidden = which !== "gateway";
    if (stepDone) stepDone.hidden = which !== "done";
    if (which !== "gateway") stopGatewayPoll();
  }

  function populateGatewayUi(order) {
    currentOrder = order;
    if (gwOrderLabel) gwOrderLabel.textContent = `Order ${order.orderRef}`;
    if (gwAmountTag) gwAmountTag.textContent = order.exactUsdt ? `$${order.exactUsdt} USD` : "Pending";
    if (openNowPayLink && order.invoiceUrl) openNowPayLink.href = order.invoiceUrl;
  }

  function populateDoneUi(code, days, emailSent) {
    if (issuedCodeEl) issuedCodeEl.textContent = code;
    if (doneDaysTag) doneDaysTag.textContent = `${days || 30} days`;
    if (codeCopyFeedback) {
      codeCopyFeedback.textContent = emailSent
        ? "Backup receipt emailed to your checkout address."
        : "Save this code now (copy button above).";
    }
  }

  async function postCheckout(payload) {
    const res = await fetch(NOWPAYMENTS_CHECKOUT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      throw new Error(data.error || `Request failed (${res.status})`);
    }
    return data;
  }

  async function pollGatewayStatus(silent) {
    if (!currentOrder || !currentOrder.orderRef || !currentOrder.buyerEmail) return;
    if (!silent && checkNowPayBtn) {
      checkNowPayBtn.disabled = true;
      checkNowPayBtn.textContent = "Checking…";
    }
    try {
      const res = await postCheckout({
        action: "status",
        orderRef: currentOrder.orderRef,
        email: currentOrder.buyerEmail,
      });
      if (res.status === "paid" && res.code) {
        populateDoneUi(res.code, res.durationDays, !!res.emailSent);
        saveDraft({
          status: "paid",
          code: res.code,
          durationDays: res.durationDays,
          orderRef: res.orderRef || currentOrder.orderRef,
          emailSent: !!res.emailSent,
        });
        showCheckoutStep("done");
      } else if (gwFeedback && !silent) {
        gwFeedback.classList.remove("is-ok");
        gwFeedback.textContent = res.message || "Waiting for confirmation — your code appears automatically once confirmed.";
      }
    } catch (err) {
      if (gwFeedback && !silent) {
        gwFeedback.classList.remove("is-ok");
        gwFeedback.textContent = err.message || "Status check failed.";
      }
    } finally {
      if (!silent && checkNowPayBtn) {
        checkNowPayBtn.disabled = false;
        checkNowPayBtn.textContent = "Check payment status";
      }
    }
  }

  function startGatewayPoll() {
    stopGatewayPoll();
    gwPollTimer = window.setInterval(() => pollGatewayStatus(true), 8000);
  }

  // Restore unfinished order or paid code across page refresh / NOWPayments redirect
  const urlOrderParam = (new URLSearchParams(window.location.search).get("order") || "").trim().toUpperCase();
  const savedDraft = loadDraft();
  if (savedDraft) {
    if (savedDraft.status === "paid" && savedDraft.code && (!urlOrderParam || !savedDraft.orderRef || savedDraft.orderRef === urlOrderParam)) {
      populateDoneUi(savedDraft.code, savedDraft.durationDays, savedDraft.emailSent);
      showCheckoutStep("done");
    } else if (
      savedDraft.orderRef &&
      savedDraft.buyerEmail &&
      savedDraft.invoiceUrl &&
      savedDraft.expiresAt &&
      Date.parse(savedDraft.expiresAt) + 24 * 60 * 60 * 1000 > Date.now() &&
      (!urlOrderParam || savedDraft.orderRef === urlOrderParam)
    ) {
      setPlan(savedDraft.planId || "30d");
      populateGatewayUi(savedDraft);
      showCheckoutStep("gateway");
      pollGatewayStatus(true);
      startGatewayPoll();
    } else {
      saveDraft(null);
    }
  }

  // If buyer landed via NOWPayments success_url (?order=ORD-...) without localStorage, open lookup prefilled
  if (urlOrderParam && /^ORD-[A-Z0-9]{4,12}$/.test(urlOrderParam) && (!currentOrder || currentOrder.orderRef !== urlOrderParam)) {
    if (stepDone && stepDone.hidden) {
      if (lookupDetails) lookupDetails.open = true;
      if (lookupRefInput) lookupRefInput.value = urlOrderParam;
      if (lookupFeedback) {
        lookupFeedback.classList.remove("is-ok");
        lookupFeedback.textContent = `Enter the checkout email used for ${urlOrderParam} to view your access code.`;
      }
    }
  }

  if (lookupOrderBtn) {
    lookupOrderBtn.addEventListener("click", async () => {
      const ref = (lookupRefInput?.value || "").trim().toUpperCase();
      const email = (lookupEmailInput?.value || "").trim().toLowerCase();
      if (!/^ORD-[A-Z0-9]{4,12}$/.test(ref)) {
        if (lookupFeedback) {
          lookupFeedback.classList.remove("is-ok");
          lookupFeedback.textContent = "Enter a valid order reference (e.g. ORD-ABC123).";
        }
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        if (lookupFeedback) {
          lookupFeedback.classList.remove("is-ok");
          lookupFeedback.textContent = "Enter the email address used during checkout.";
        }
        return;
      }
      const orig = lookupOrderBtn.textContent;
      lookupOrderBtn.disabled = true;
      lookupOrderBtn.textContent = "Checking…";
      try {
        const res = await postCheckout({ action: "status", orderRef: ref, email });
        if (res.status === "paid" && res.code) {
          populateDoneUi(res.code, res.durationDays, !!res.emailSent);
          saveDraft({
            status: "paid",
            code: res.code,
            durationDays: res.durationDays,
            orderRef: res.orderRef || ref,
            emailSent: !!res.emailSent,
          });
          showCheckoutStep("done");
        } else if (res.status === "pending" && res.invoiceUrl) {
          const restored = {
            orderRef: res.orderRef || ref,
            buyerEmail: email,
            invoiceUrl: res.invoiceUrl,
            exactUsdt: "",
            expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
          };
          populateGatewayUi(restored);
          if (gwAmountTag) gwAmountTag.textContent = "Pending";
          saveDraft(restored);
          if (gwFeedback) {
            gwFeedback.classList.remove("is-ok");
            gwFeedback.textContent = res.message || "Waiting for NOWPayments confirmation.";
          }
          showCheckoutStep("gateway");
          startGatewayPoll();
        } else if (lookupFeedback) {
          lookupFeedback.classList.remove("is-ok");
          lookupFeedback.textContent = res.message || "Order is expired or not confirmed yet.";
        }
      } catch (err) {
        if (lookupFeedback) {
          lookupFeedback.classList.remove("is-ok");
          lookupFeedback.textContent = err.message || "Could not look up that order.";
        }
      } finally {
        lookupOrderBtn.disabled = false;
        lookupOrderBtn.textContent = orig;
      }
    });
  }

  function validateEmailField() {
    const val = (emailInput?.value || "").trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
    if (emailErr) {
      emailErr.textContent = val.length === 0 ? "Enter your email address." : ok ? "" : "Use a valid email format (e.g. name@example.com).";
    }
    return ok ? val : null;
  }

  if (emailInput) {
    emailInput.addEventListener("blur", () => {
      if (emailInput.value.trim().length > 0) validateEmailField();
    });
  }

  buyBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      setPlan(btn.getAttribute("data-buy-plan"));
      saveDraft(null);
      showCheckoutStep("form");
      emailInput?.focus();
    });
  });

  if (startBtn) {
    startBtn.addEventListener("click", async () => {
      const email = validateEmailField();
      if (!email) {
        emailInput?.focus();
        return;
      }
      const orig = startBtn.textContent;
      startBtn.disabled = true;
      startBtn.textContent = "Creating invoice…";
      if (emailErr) emailErr.textContent = "";
      try {
        const order = await postCheckout({
          action: "create",
          planId: selectedPlanId,
          email,
        });
        populateGatewayUi(order);
        saveDraft(order);
        if (gwFeedback) {
          gwFeedback.classList.remove("is-ok");
          gwFeedback.textContent = "Invoice ready — open checkout above, then wait here for confirmation.";
        }
        showCheckoutStep("gateway");
        startGatewayPoll();
        if (order.invoiceUrl) window.open(order.invoiceUrl, "_blank", "noopener,noreferrer");
      } catch (err) {
        if (emailErr) emailErr.textContent = err.message || "Could not create invoice.";
      } finally {
        startBtn.disabled = false;
        startBtn.textContent = orig;
      }
    });
  }

  async function copyTextFeedback(btn, text, msgEl, label) {
    if (!text) return;
    const orig = btn.textContent;
    btn.disabled = true;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Copied";
      if (msgEl) {
        msgEl.classList.add("is-ok");
        msgEl.classList.remove("is-error");
        msgEl.textContent = `${label} copied.`;
      }
    } catch (_) {
      btn.textContent = orig;
    } finally {
      window.setTimeout(() => {
        btn.disabled = false;
        btn.textContent = orig;
      }, 1200);
    }
  }

  if (checkNowPayBtn) {
    checkNowPayBtn.addEventListener("click", () => pollGatewayStatus(false));
  }
  if (resetGwOrderBtn) {
    resetGwOrderBtn.addEventListener("click", () => {
      currentOrder = null;
      saveDraft(null);
      showCheckoutStep("form");
    });
  }
  if (copyCodeBtn) {
    copyCodeBtn.addEventListener("click", () => {
      copyTextFeedback(copyCodeBtn, issuedCodeEl?.textContent || "", codeCopyFeedback, "Access code");
    });
  }
  if (buyAnotherBtn) {
    buyAnotherBtn.addEventListener("click", () => {
      currentOrder = null;
      saveDraft(null);
      showCheckoutStep("form");
    });
  }
});
