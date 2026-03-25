(function app() {
  const core = window.MarketplaceCore;
  const root = document.getElementById("app");
  const topbarTitle = document.getElementById("topbar-title");
  const copy = {
    en: {
      hero: "Trusted home help in one place",
      sub: "Book cleaning, plumbing, cooking, drivers, and laundry with transparent pricing and verified workers.",
      customer: "Customer", admin: "Admin", profile: "Profile", catalog: "Service catalog", studio: "Booking studio",
      history: "Booking history", support: "Support", workers: "Worker verification", pricing: "Pricing packages",
      ops: "Booking operations", disputes: "Disputes", name: "Name", phone: "Phone", city: "City", area: "Area",
      address: "Address line", language: "Language", save: "Save", book: "Book and pay", reset: "Reset demo",
      selectPackage: "Select package", date: "Preferred date", time: "Preferred time", pickupDate: "Pickup date",
      pickupTime: "Pickup time", items: "Bundle or item count", notes: "Notes", price: "Price", duration: "Duration",
      assigned: "Assigned worker", none: "Not assigned yet", cancel: "Cancel booking", rate: "Rate service",
      submit: "Submit rating", approve: "Approve", reject: "Reject", assign: "Assign", complete: "Mark complete",
      refund: "Refund", update: "Update", pending: "Pending admin confirmation", auto: "Auto-assigned",
      reviewDone: "Review submitted", freeCancel: "Free cancellation", lateFee: "Late cancellation fee applied",
      pickup: "Pickup status", delivery: "Delivery status"
    },
    hi: {
      hero: "Trusted home help in one place",
      sub: "Book cleaning, plumbing, cooking, drivers, and laundry with transparent pricing and verified workers.",
      customer: "Customer", admin: "Admin", profile: "Profile", catalog: "Service catalog", studio: "Booking studio",
      history: "Booking history", support: "Support", workers: "Worker verification", pricing: "Pricing packages",
      ops: "Booking operations", disputes: "Disputes", name: "Name", phone: "Phone", city: "City", area: "Area",
      address: "Address line", language: "Language", save: "Save", book: "Book", reset: "Reset demo",
      selectPackage: "Select package", date: "Preferred date", time: "Preferred time", pickupDate: "Pickup date",
      pickupTime: "Pickup time", items: "Bundle or item count", notes: "Notes", price: "Price", duration: "Duration",
      assigned: "Assigned worker", none: "Not assigned yet", cancel: "Cancel booking", rate: "Rate service",
      submit: "Submit rating", approve: "Approve", reject: "Reject", assign: "Assign", complete: "Mark complete",
      refund: "Refund", update: "Update", pending: "Pending admin confirmation", auto: "Auto-assigned",
      reviewDone: "Review submitted", freeCancel: "Free cancellation", lateFee: "Late cancellation fee applied",
      pickup: "Pickup status", delivery: "Delivery status"
    }
  };
  const slots = ["08:00", "09:00", "10:00", "13:00", "15:00", "18:00"];
  const services = ["home_cleaning", "plumbing", "cooking", "driver", "laundry"];
  const THEME_KEY = "ezyghar-theme";
  const serviceAccents = { home_cleaning: "sky", plumbing: "amber", cooking: "rose", driver: "emerald", laundry: "violet" };
  const serviceExplainers = {
    home_cleaning: {
      includedTitle: "What's Included",
      included: [
        { title: "Kitchen deep cleaning", points: ["Degreasing of exhaust fans and tiles", "External cleaning of cabinets and counters"] },
        { title: "Bathroom scrubbing", points: ["Descaling taps and showerheads", "Deep floor and wall tile cleaning"] },
        { title: "Living and bedrooms", points: ["Floor mopping and mechanized scrubbing", "Cobweb removal and dry dusting of walls"] }
      ],
      steps: [
        { title: "Book your slot", copy: "Choose your preferred date and time. Our concierge matches you with the best nearby cleaning team." },
        { title: "Service execution", copy: "Certified professionals arrive with kits, cleaning chemicals, and a room-by-room checklist." },
        { title: "Final inspection", copy: "We walk through the home with you to confirm every promised zone has been completed." }
      ]
    },
    plumbing: {
      includedTitle: "What We Handle",
      included: [
        { title: "Leak and pressure checks", points: ["Tap, flush tank, and washbasin leak inspection", "Pressure diagnosis for low-flow fixtures"] },
        { title: "Repairs and replacements", points: ["Minor fitting replacement and sealing work", "Labor coverage for standard fixture jobs"] },
        { title: "Safety and cleanup", points: ["Post-repair testing before handover", "Work area wiped down after completion"] }
      ],
      steps: [
        { title: "Raise the request", copy: "Share the issue, affected area, and preferred slot so we can prepare the right plumber." },
        { title: "Diagnosis and repair", copy: "The pro inspects the line or fixture, confirms the scope, and completes the approved work." },
        { title: "Handover", copy: "Water flow, leak status, and fittings are rechecked before the booking is closed." }
      ]
    },
    cooking: {
      includedTitle: "What Your Cook Covers",
      included: [
        { title: "Meal preparation", points: ["Breakfast, lunch, or dinner prep for the family", "Ingredient washing, chopping, and base preparation"] },
        { title: "Kitchen support", points: ["Basic stovetop and utensil cleanup", "Storage guidance for prepped meals"] },
        { title: "Flexible preferences", points: ["Veg or non-veg household preferences respected", "Spice level and routine notes followed"] }
      ],
      steps: [
        { title: "Choose a time block", copy: "Pick the slot that fits your kitchen routine and tell us what meal support you need." },
        { title: "Cook arrives prepared", copy: "Your assigned cook follows your menu and household preferences during the booked window." },
        { title: "Wrap-up and storage", copy: "Meals are packed or plated, the kitchen is reset, and any prep for the next meal is noted." }
      ]
    },
    driver: {
      includedTitle: "Driver Booking Details",
      included: [
        { title: "Hourly chauffeur support", points: ["4-hour and 8-hour blocks for errands or family travel", "Coverage within approved city limits"] },
        { title: "Verified professionals", points: ["Phone-verified and manually reviewed drivers", "Top-rated drivers prioritized for assignment"] },
        { title: "Trip convenience", points: ["Wait time included within the booked slot", "Flexible multi-stop household travel"] }
      ],
      steps: [
        { title: "Reserve your time", copy: "Select the date and start time that fits your outing, office run, or family schedule." },
        { title: "Driver assignment", copy: "We auto-assign a verified driver based on area coverage, availability, and rating." },
        { title: "Ride completion", copy: "At the end of the slot, you review the experience and book the next outing in one tap." }
      ]
    },
    laundry: {
      includedTitle: "Laundry Service Includes",
      included: [
        { title: "Pickup and delivery", points: ["Doorstep pickup in your chosen time window", "Return delivery ETA shared after processing"] },
        { title: "Wash and care", points: ["Wash, fold, or premium garment care by package", "Separation and handling based on fabric type"] },
        { title: "Tracking updates", points: ["Pickup, processing, and out-for-delivery status", "Support available for urgent turnaround requests"] }
      ],
      steps: [
        { title: "Schedule pickup", copy: "Choose a pickup date and time, then tell us the bundle size or item count." },
        { title: "Processing", copy: "Your order moves through washing, folding, or premium garment treatment at the partner hub." },
        { title: "Delivery back home", copy: "We update the delivery status and send the cleaned items back to your doorstep." }
      ]
    }
  };
  let state = core.loadState(window.localStorage);
  let ui = { tab: "customer", lang: core.getCurrentUser(state).preferred_language || "en", service: "home_cleaning", rating: {}, msg: "", navTab: "home", theme: window.localStorage.getItem(THEME_KEY) || "dark" };

  const t = (k) => copy[ui.lang][k] || copy.en[k] || k;
  const esc = (v) => String(v || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;");
  const money = (v) => new Intl.NumberFormat(ui.lang === "hi" ? "hi-IN" : "en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v || 0);
  const day = (v) => new Intl.DateTimeFormat(ui.lang === "hi" ? "hi-IN" : "en-IN", { dateStyle: "medium" }).format(new Date(v));
  const shortDay = (v) => new Intl.DateTimeFormat(ui.lang === "hi" ? "hi-IN" : "en-IN", { month: "short", day: "numeric" }).format(new Date(v));
  const user = () => core.getCurrentUser(state);
  const address = () => core.getPrimaryAddress(state);
  const summary = () => core.getStateSummary(state);
  const pkg = (id) => core.getPackage(state, id);
  const serviceName = (s) => core.SERVICE_DEFINITIONS[s].names[ui.lang];
  const selectedPackages = () => state.packages.filter((p) => p.service === ui.service && p.areaCoverage.includes(address().area));
  const selectedPackage = () => selectedPackages()[0] || null;
  const saveState = (next) => { state = next; core.saveState(window.localStorage, state); ui.lang = user().preferred_language || ui.lang; render(); };
  const setMessage = (text) => { ui.msg = text; };
  const statusText = (status) => String(status || "").replace(/_/g, " ");
  const bookingStart = (booking) => { const timing = core.getBookingTiming(booking, core.getPackage(state, booking.package_id)); return timing ? timing.start : null; };
  const upcomingBookings = () => core.getUserBookings(state, state.currentUserId).filter((b) => b.status !== "completed" && b.status !== "cancelled").slice().sort((a, b) => (bookingStart(a)?.getTime() || Number.MAX_SAFE_INTEGER) - (bookingStart(b)?.getTime() || Number.MAX_SAFE_INTEGER));
  const popularPackages = () => {
    const area = address().area;
    return state.packages.filter((p) => p.areaCoverage.includes(area)).slice().sort((a, b) => {
      const diff = core.eligibleWorkers(state, b.service, area).length - core.eligibleWorkers(state, a.service, area).length;
      return diff || a.price - b.price;
    });
  };
  function serviceDetailsView(service) {
    const details = serviceExplainers[service];
    if (!details) return "";
    return `
      <section class="panel detail-section">
        <div class="section-title">
          <div>
            <div class="eyebrow">${details.includedTitle}</div>
            <h3>${esc(serviceName(service))}</h3>
          </div>
        </div>
        <div class="detail-stack">
          ${details.included.map((block) => `
            <article class="detail-card">
              <div class="detail-card__icon">${esc(core.ICON_MAP[core.SERVICE_DEFINITIONS[service].icon])}</div>
              <strong>${esc(block.title)}</strong>
              <ul class="detail-list">
                ${block.points.map((point) => `<li>${esc(point)}</li>`).join("")}
              </ul>
            </article>
          `).join("")}
        </div>
      </section>
      <section class="panel process-section">
        <div class="section-title">
          <div>
            <div class="eyebrow">How it Works</div>
            <h3>${esc(serviceName(service))}</h3>
          </div>
        </div>
        <div class="process-timeline">
          ${details.steps.map((step, index) => `
            <article class="timeline-step">
              <div class="timeline-step__index">${index + 1}</div>
              <div class="timeline-step__content">
                <strong>${esc(step.title)}</strong>
                <p>${esc(step.copy)}</p>
              </div>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }
  function updateTopbar() {
    if (!topbarTitle) return;
    if (ui.tab === "admin") { topbarTitle.textContent = "Admin control room"; return; }
    const a = address();
    topbarTitle.textContent = a ? `${a.area}, ${a.city}` : "EzyGhar";
  }
  function applyTheme() {
    document.body.classList.remove("theme-dark", "theme-light");
    document.body.classList.add(ui.theme === "light" ? "theme-light" : "theme-dark");
    window.localStorage.setItem(THEME_KEY, ui.theme);
  }
  function homeView() {
    const s = summary();
    const a = address();
    const currentUser = user();
    const liveBooking = upcomingBookings()[0] || null;
    const worker = liveBooking?.assigned_worker_id ? core.getWorker(state, liveBooking.assigned_worker_id) : null;
    const promos = [
      { badge: "Launch perk", title: "Flat 20% off your first booking", copy: "Apply WELCOME20 at checkout for any instant service." },
      { badge: "Fast fulfilment", title: "Same-day slots across your neighbourhood", copy: `${s.liveWorkers} verified professionals are active in ${a.area}.` }
    ];
    const expertise = services.map((service) => {
      const def = core.SERVICE_DEFINITIONS[service];
      const count = state.packages.filter((entry) => entry.service === service && entry.areaCoverage.includes(a.area)).length;
      return { service, icon: core.ICON_MAP[def.icon], name: def.names[ui.lang], accent: serviceAccents[service], available: count };
    });
    const featured = popularPackages().slice(0, 3).map((entry) => {
      const lead = core.eligibleWorkers(state, entry.service, a.area)[0];
      return { service: entry.service, name: entry.name[ui.lang], detail: entry.description[ui.lang], price: entry.price, rating: lead ? lead.rating.toFixed(1) : "4.7", jobs: lead ? lead.completed_jobs : 20 };
    });
    const leadText = liveBooking ? (worker ? `Assigned to ${worker.name}` : liveBooking.status === "pending_confirmation" ? "Awaiting manual confirmation" : "Assigning the best nearby professional") : "Explore fast booking options curated for your address";
    const scheduleText = liveBooking ? `${shortDay(liveBooking.pickup_date || liveBooking.date)} · ${esc(liveBooking.pickup_time || liveBooking.start_time || liveBooking.time)}` : `${s.bookingsToday} live requests flowing through ${state.settings.launchCity}`;
    return `
      <section class="dashboard-shell">
        <div class="search-strip" role="search">
          <span class="search-strip__icon" aria-hidden="true">&#8981;</span>
          <button class="search-strip__button" type="button" data-action="nav-to" data-nav="services">Search for AC repair, laundry, or cleaning</button>
        </div>
        <section class="dashboard-hero">
          <div>
            <p class="dashboard-hero__eyebrow">Concierge picks for ${esc(currentUser.name.split(" ")[0])}</p>
            <h2 class="dashboard-hero__title">${esc(t("hero"))}</h2>
            <p class="dashboard-hero__copy">${esc(t("sub"))}</p>
          </div>
          <div class="dashboard-hero__stats">
            <article><span>Live pros</span><strong>${s.liveWorkers}</strong></article>
            <article><span>Area</span><strong>${esc(a.area)}</strong></article>
            <article><span>GMV</span><strong>${money(s.revenue)}</strong></article>
          </div>
        </section>
        <section class="dashboard-section">
          <div class="section-heading">
            <div><p class="section-kicker">Active request</p><h3>${liveBooking ? esc(serviceName(liveBooking.service)) : "Ready when you are"}</h3></div>
            <button class="chip-link" type="button" data-action="nav-to" data-nav="bookings">Track</button>
          </div>
          <article class="active-request-card">
            <div class="active-request-card__copy">
              <span class="status-badge">${liveBooking ? esc(statusText(liveBooking.status)) : "new user offer"}</span>
              <strong>${liveBooking ? esc(liveBooking.package_name) : "Book your first service in under a minute"}</strong>
              <p>${esc(leadText)}</p>
              <small>${scheduleText}</small>
            </div>
            <div class="active-request-card__glow" aria-hidden="true"></div>
          </article>
        </section>
        <section class="dashboard-section"><div class="promo-rail">${promos.map((promo, index) => `<article class="promo-card promo-card--${index + 1}"><span>${esc(promo.badge)}</span><strong>${esc(promo.title)}</strong><p>${esc(promo.copy)}</p></article>`).join("")}</div></section>
        <section class="dashboard-section">
          <div class="section-heading">
            <div><p class="section-kicker">Our expertise</p><h3>Services around ${esc(a.area)}</h3></div>
            <button class="chip-link" type="button" data-action="nav-to" data-nav="services">View all</button>
          </div>
          <div class="expertise-grid">${expertise.map((item) => `<button class="expertise-card expertise-card--${item.accent}" type="button" data-action="nav-to" data-nav="services" data-service="${item.service}"><span class="expertise-card__icon">${item.icon}</span><strong>${esc(item.name)}</strong><small>${item.available} options</small></button>`).join("")}</div>
        </section>
        <section class="dashboard-section">
          <div class="section-heading"><div><p class="section-kicker">Popular now</p><h3>Top-rated in ${esc(a.area)}</h3></div></div>
          <div class="featured-stack">${featured.map((item) => `<article class="featured-card"><div class="featured-card__media featured-card__media--${item.service}"></div><div class="featured-card__body"><div class="featured-card__meta"><span>&#9733; ${esc(item.rating)}</span><span>${item.jobs}+ jobs</span></div><strong>${esc(item.name)}</strong><p>${esc(item.detail)}</p><div class="featured-card__footer"><span>${money(item.price)}</span><button class="primary-inline-btn" type="button" data-action="nav-to" data-nav="services" data-service="${item.service}">Book now</button></div></div></article>`).join("")}</div>
        </section>
        <section class="panel support-card">
          <div class="section-title"><div><div class="eyebrow">${t("support")}</div><h3>WhatsApp concierge</h3></div><a href="${esc(state.settings.supportLink)}" target="_blank" rel="noreferrer">${esc(state.settings.supportPhone)}</a></div>
          <p class="helper-text">Use support for reschedules, special requests, or help choosing the right package.</p>
        </section>
      </section>`;
  }
  function servicesView() {
    const a = address();
    const p = selectedPackage();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const iso = tomorrow.toISOString().slice(0, 10);
    const serviceCards = services.map((service) => {
      const list = state.packages.filter((item) => item.service === service && item.areaCoverage.includes(a.area));
      const priceText = list.length ? money(Math.min(...list.map((item) => item.price))) : "Unavailable";
      return `<button class="service-card ${ui.service === service ? "active" : ""}" type="button" data-action="pick-service" data-service="${service}"><div><div class="service-icon">${core.ICON_MAP[core.SERVICE_DEFINITIONS[service].icon]}</div><strong>${esc(serviceName(service))}</strong><p class="helper-text">${esc(core.SERVICE_DEFINITIONS[service].description[ui.lang])}</p></div><div class="meta-wrap"><span class="pill">${list.length} packages</span><span>${priceText}</span></div></button>`;
    }).join("");
    const options = selectedPackages().map((item, index) => `<option value="${item.id}" ${index === 0 ? "selected" : ""}>${esc(item.name[ui.lang])} - ${money(item.price)}</option>`).join("");
    const slotOptions = slots.map((slot) => `<option value="${slot}">${slot}</option>`).join("");
    const dynamic = ui.service === "laundry"
      ? `<div class="field"><label>${t("pickupDate")}</label><input type="date" name="pickup_date" value="${iso}" required></div><div class="field"><label>${t("pickupTime")}</label><select name="pickup_time">${slotOptions}</select></div><div class="field field-full"><label>${t("items")}</label><input name="package_type_or_item_count" value="1 family bundle"></div>`
      : ui.service === "driver"
        ? `<div class="field"><label>${t("date")}</label><input type="date" name="date" value="${iso}" required></div><div class="field"><label>${t("time")}</label><select name="start_time">${slotOptions}</select></div>`
        : `<div class="field"><label>${t("date")}</label><input type="date" name="date" value="${iso}" required></div><div class="field"><label>${t("time")}</label><select name="time">${slotOptions}</select></div>`;
    const studio = p
      ? `<section class="panel" style="margin-top:14px;"><div class="section-title"><div><div class="eyebrow">${t("studio")}</div><h3>${esc(p.name[ui.lang])}</h3></div><div class="pill">${p.booking_type === "request" ? t("pending") : t("auto")}</div></div><div class="summary-grid" style="margin-bottom:14px;"><article class="summary-card"><span class="muted">${t("price")}</span><strong>${money(p.price)}</strong></article><article class="summary-card"><span class="muted">${t("duration")}</span><strong>${p.durationHours}h</strong></article></div><p class="helper-text" style="margin-bottom:14px;">${esc(p.description[ui.lang])}</p><form id="booking-form" class="form-grid"><div class="field field-full"><label>${t("selectPackage")}</label><select name="package_id">${options}</select></div>${dynamic}<div class="field field-full"><label>${t("notes")}</label><textarea name="notes"></textarea></div><input type="hidden" name="city" value="${esc(a.city)}"><input type="hidden" name="area" value="${esc(a.area)}"><input type="hidden" name="address_line" value="${esc(a.line1)}"><div class="field field-full"><button class="primary-btn" type="submit">${t("book")}</button></div></form></section>`
      : `<div class="empty-state" style="margin-top:14px;">No packages for ${esc(serviceName(ui.service))} in ${esc(a.area)} yet.</div>`;
    return `<section class="panel"><div class="section-title"><div><div class="eyebrow">${t("catalog")}</div><h3>${esc(serviceName(ui.service))}</h3></div></div><div class="service-grid">${serviceCards}</div></section>${studio}${serviceDetailsView(ui.service)}`;
  }

  function bookingsView() {
    const bookings = core.getUserBookings(state, state.currentUserId).map((booking) => {
      const worker = booking.assigned_worker_id ? core.getWorker(state, booking.assigned_worker_id) : null;
      const review = core.getReviewForBooking(state, booking.id);
      const when = booking.service === "laundry" ? `${day(booking.pickup_date)} ${esc(booking.pickup_time)}` : booking.service === "driver" ? `${day(booking.date)} ${esc(booking.start_time)}` : `${day(booking.date)} ${esc(booking.time)}`;
      return `<article class="booking-card"><div class="booking-row"><div><div class="pill">${esc(serviceName(booking.service))}</div><h3>${esc(booking.package_name)}</h3></div><span class="status-pill status-${esc(booking.status)}">${esc(statusText(booking.status))}</span></div><div class="meta-wrap"><span>${when}</span><span>${esc(booking.area)}</span><span>${money(booking.amount)}</span></div><div class="meta-wrap"><span>${t("assigned")}: ${esc(worker ? worker.name : t("none"))}</span>${booking.service === "laundry" ? `<span>${t("pickup")}: ${esc(booking.pickup_status || "-")}</span><span>${t("delivery")}: ${esc(booking.delivery_status || "-")}</span>` : ""}</div><div class="admin-actions">${booking.status !== "cancelled" && booking.status !== "completed" ? `<button class="danger-btn" type="button" data-action="cancel" data-id="${booking.id}">${t("cancel")}</button>` : ""}${booking.status === "completed" && !review ? `<button class="soft-btn" type="button" data-action="show-rate" data-id="${booking.id}">${t("rate")}</button>` : ""}${review ? `<span class="pill">${t("reviewDone")}</span>` : ""}</div>${ui.rating[booking.id] ? `<form class="form-grid" data-review="${booking.id}"><div class="field"><label>Rating</label><select name="rating"><option value="5">5</option><option value="4">4</option><option value="3">3</option></select></div><div class="field field-full"><label>Comment</label><textarea name="comment"></textarea></div><div class="field field-full"><button class="primary-btn" type="submit">${t("submit")}</button></div></form>` : ""}${booking.cancellation_fee ? `<div class="pill">${t("lateFee")}: ${money(booking.cancellation_fee)}</div>` : booking.status === "cancelled" ? `<div class="pill">${t("freeCancel")}</div>` : ""}</article>`;
    }).join("") || `<div class="empty-state">No bookings yet. Browse services to book.</div>`;
    return `<section class="panel"><div class="section-title"><div><div class="eyebrow">${t("history")}</div><h3>Your Bookings</h3></div></div><div class="bookings-grid">${bookings}</div></section>`;
  }

  function profileView() {
    const a = address();
    return `<section class="panel"><div class="section-title"><div><div class="eyebrow">${t("profile")}</div><h3>${esc(user().name)}</h3></div><button class="ghost-btn" type="button" data-action="reset">${t("reset")}</button></div><form id="profile-form" class="form-grid"><div class="field"><label>${t("name")}</label><input name="name" value="${esc(user().name)}"></div><div class="field"><label>${t("phone")}</label><input name="phone" value="${esc(user().phone)}"></div><div class="field"><label>${t("city")}</label><input name="city" value="${esc(a.city)}"></div><div class="field"><label>${t("area")}</label><select name="area">${state.settings.supportedAreas.map((area) => `<option value="${esc(area)}" ${a.area === area ? "selected" : ""}>${esc(area)}</option>`).join("")}</select></div><div class="field field-full"><label>${t("address")}</label><input name="line1" value="${esc(a.line1)}"></div><div class="field"><label>${t("language")}</label><select name="preferred_language"><option value="en" ${user().preferred_language === "en" ? "selected" : ""}>English</option><option value="hi" ${user().preferred_language === "hi" ? "selected" : ""}>Hindi</option></select></div><div class="field field-full"><button class="primary-btn" type="submit">${t("save")}</button></div></form></section><section class="panel" style="margin-top:14px;"><div class="section-title"><div><div class="eyebrow">Appearance</div><h3>${ui.theme === "light" ? "Light mode" : "Dark mode"}</h3></div><div class="segmented" aria-label="Theme toggle"><button class="tab-toggle ${ui.theme === "light" ? "active" : ""}" data-action="set-theme" data-theme="light" type="button">Light</button><button class="tab-toggle ${ui.theme === "dark" ? "active" : ""}" data-action="set-theme" data-theme="dark" type="button">Dark</button></div></div></section><section class="panel" style="margin-top:14px;"><div class="section-title"><div><div class="eyebrow">Switch Mode</div><h3>${ui.tab === "customer" ? t("customer") : t("admin")}</h3></div><div class="segmented" aria-label="Mode toggle"><button class="tab-toggle ${ui.tab === "customer" ? "active" : ""}" data-tab="customer" type="button">${t("customer")}</button><button class="tab-toggle ${ui.tab === "admin" ? "active" : ""}" data-tab="admin" type="button">${t("admin")}</button></div></div></section>`;
  }
  function adminView() {
    const s = summary();
    const pendingWorkers = state.workers.filter((worker) => worker.verification_status === "pending_review").map((worker) => `<article class="worker-card"><div class="booking-row"><div><strong>${esc(worker.name)}</strong><div class="meta-wrap"><span>${esc(worker.services.map(serviceName).join(", "))}</span><span>${worker.rating.toFixed(1)} rating</span></div></div><span class="status-pill status-pending_review">${esc(statusText(worker.verification_status))}</span></div><div class="meta-wrap"><span>${esc(worker.areas.join(", "))}</span><span>ID: ${worker.id_submitted ? "yes" : "no"}</span><span>Phone: ${worker.phone_verified ? "yes" : "no"}</span></div><div class="admin-actions"><button class="primary-btn" style="width:auto;" type="button" data-action="verify" data-id="${worker.id}" data-status="approved">${t("approve")}</button><button class="danger-btn" type="button" data-action="verify" data-id="${worker.id}" data-status="rejected">${t("reject")}</button></div></article>`).join("") || `<div class="empty-state">No workers pending review.</div>`;
    const pricing = state.packages.map((entry) => `<article class="package-card"><strong>${esc(entry.name[ui.lang])}</strong><div class="meta-wrap"><span class="pill">${esc(serviceName(entry.service))}</span><span>${entry.durationHours}h</span><span>${esc(entry.booking_type)}</span></div><form class="price-input-wrap" data-price="${entry.id}"><input name="price" type="number" min="100" value="${entry.price}"><button class="soft-btn" type="submit">${t("update")}</button></form></article>`).join("");
    const bookings = state.bookings.map((booking) => {
      const eligible = core.eligibleWorkers(state, booking.service, booking.area);
      return `<article class="admin-booking-card"><div class="booking-row"><div><div class="pill">${esc(serviceName(booking.service))}</div><strong>${esc(booking.package_name)}</strong></div><span class="status-pill status-${esc(booking.status)}">${esc(statusText(booking.status))}</span></div><div class="meta-wrap"><span>${esc(booking.area)}</span><span>${money(booking.amount)}</span><span>${esc(booking.assignment_status)}</span></div><form class="form-grid" data-assign="${booking.id}"><div class="field field-full"><label>${t("assigned")}</label><select name="worker_id"><option value="">${t("none")}</option>${eligible.map((worker) => `<option value="${worker.id}" ${booking.assigned_worker_id === worker.id ? "selected" : ""}>${esc(worker.name)} (${worker.rating.toFixed(1)})</option>`).join("")}</select></div><div class="field"><button class="soft-btn" type="submit">${t("assign")}</button></div><div class="field"><button class="ghost-btn" type="button" data-action="complete" data-id="${booking.id}">${t("complete")}</button></div></form><div class="admin-actions"><button class="danger-btn" type="button" data-action="dispute" data-id="${booking.id}">Dispute</button><button class="ghost-btn" type="button" data-action="refund" data-id="${booking.id}">${t("refund")}</button></div>${booking.service === "laundry" ? `<form class="form-grid" data-laundry="${booking.id}"><div class="field"><label>${t("pickup")}</label><select name="pickup_status">${["pickup_scheduled", "picked_up"].map((status) => `<option value="${status}" ${booking.pickup_status === status ? "selected" : ""}>${esc(status)}</option>`).join("")}</select></div><div class="field"><label>${t("delivery")}</label><select name="delivery_status">${["awaiting_processing", "processing", "out_for_delivery", "delivered"].map((status) => `<option value="${status}" ${booking.delivery_status === status ? "selected" : ""}>${esc(status)}</option>`).join("")}</select></div><div class="field"><button class="soft-btn" type="submit">${t("update")}</button></div></form>` : ""}</article>`;
    }).join("");
    const disputes = state.disputes.map((dispute) => { const booking = core.getBooking(state, dispute.booking_id); return `<article class="package-card"><strong>${booking ? esc(booking.package_name) : "Unknown booking"}</strong><div class="meta-wrap"><span>${esc(dispute.status)}</span><span>${booking ? esc(serviceName(booking.service)) : ""}</span></div><p class="helper-text">${esc(dispute.note)}</p></article>`; }).join("");
    return `<section class="panel"><div class="section-title"><div><div class="eyebrow">Admin Dashboard</div><h3>${t("admin")}</h3></div><button class="ghost-btn" type="button" data-action="back-customer">&larr; Customer</button></div><div class="summary-grid"><article class="summary-card"><span class="muted">Pending review</span><strong>${s.pendingWorkers}</strong></article><article class="summary-card"><span class="muted">Total GMV</span><strong>${money(s.revenue)}</strong></article></div></section><div class="admin-stack"><section class="panel"><div class="section-title"><div><div class="eyebrow">${t("workers")}</div><h3>${t("admin")}</h3></div></div><div class="worker-grid">${pendingWorkers}</div></section><section class="panel"><div class="section-title"><div><div class="eyebrow">${t("pricing")}</div><h3>${t("pricing")}</h3></div></div><div class="package-grid">${pricing}</div></section><section class="panel"><div class="section-title"><div><div class="eyebrow">${t("ops")}</div><h3>${t("ops")}</h3></div></div><div class="admin-bookings-grid">${bookings}</div></section><section class="panel"><div class="section-title"><div><div class="eyebrow">${t("disputes")}</div><h3>${t("disputes")}</h3></div></div><div class="package-grid">${disputes}</div></section></div>`;
  }

  function updateNavTabs() {
    document.querySelectorAll(".nav-tab").forEach((button) => button.classList.toggle("active", button.dataset.nav === ui.navTab));
    document.querySelectorAll(".lang-toggle").forEach((button) => button.classList.toggle("active", button.dataset.lang === ui.lang));
  }

  function render() {
    applyTheme();
    updateTopbar();
    updateNavTabs();
    let content = ui.msg ? `<section class="panel" style="margin-bottom:14px;"><div class="pill">${esc(ui.msg)}</div></section>` : "";
    if (ui.tab === "admin") content += adminView();
    else if (ui.navTab === "services") content += servicesView();
    else if (ui.navTab === "bookings") content += bookingsView();
    else if (ui.navTab === "profile") content += profileView();
    else content += homeView();
    root.innerHTML = content;
  }

  const formObject = (form) => Object.fromEntries(new FormData(form).entries());

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action], .tab-toggle, .lang-toggle, .nav-tab");
    if (!target) return;
    try {
      if (target.classList.contains("nav-tab")) { if (ui.tab === "admin") ui.tab = "customer"; ui.navTab = target.dataset.nav; ui.msg = ""; render(); return; }
      if (target.classList.contains("lang-toggle")) { ui.lang = target.dataset.lang; render(); return; }
      if (target.dataset.action === "set-theme") { ui.theme = target.dataset.theme === "light" ? "light" : "dark"; render(); return; }
      if (target.classList.contains("tab-toggle")) { ui.tab = target.dataset.tab; if (ui.tab === "customer") ui.navTab = "home"; ui.msg = ""; render(); return; }
      if (target.dataset.action === "nav-to") { ui.navTab = target.dataset.nav; if (target.dataset.service) ui.service = target.dataset.service; ui.msg = ""; render(); return; }
      if (target.dataset.action === "back-customer") { ui.tab = "customer"; ui.navTab = "home"; ui.msg = ""; render(); return; }
      if (target.dataset.action === "pick-service") ui.service = target.dataset.service;
      if (target.dataset.action === "reset") { state = core.resetState(window.localStorage); ui = { tab: "customer", lang: core.getCurrentUser(state).preferred_language || "en", service: "home_cleaning", rating: {}, msg: t("reset"), navTab: "home" }; render(); return; }
      if (target.dataset.action === "cancel") { const result = core.cancelBooking(state, target.dataset.id); setMessage(result.booking.cancellation_fee ? t("lateFee") : t("freeCancel")); saveState(result.state); return; }
      if (target.dataset.action === "show-rate") ui.rating[target.dataset.id] = true;
      if (target.dataset.action === "verify") { const result = core.updateWorkerVerification(state, target.dataset.id, target.dataset.status); setMessage(t("update")); saveState(result.state); return; }
      if (target.dataset.action === "complete") { const result = core.markBookingCompleted(state, target.dataset.id); setMessage(t("update")); saveState(result.state); return; }
      if (target.dataset.action === "dispute") { const result = core.openDispute(state, target.dataset.id, "Manual admin follow-up requested."); setMessage(t("update")); saveState(result.state); return; }
      if (target.dataset.action === "refund") { const booking = core.getBooking(state, target.dataset.id); const result = core.refundBooking(state, target.dataset.id, booking.amount); setMessage(t("refund")); saveState(result.state); return; }
      render();
    } catch (error) { setMessage(error.message); render(); }
  });
  document.addEventListener("submit", (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();
    try {
      if (form.id === "profile-form") { const result = core.updateUserProfile(state, formObject(form)); setMessage(t("update")); saveState(result.state); return; }
      if (form.id === "booking-form") {
        const input = formObject(form);
        const packageConfig = pkg(input.package_id);
        if (packageConfig.service !== "laundry") input.duration_hours = packageConfig.durationHours;
        if (packageConfig.service === "laundry") input.delivery_eta = `${input.pickup_date} 19:00`;
        const result = core.createBooking(state, input);
        setMessage(result.booking.booking_type === "request" ? t("pending") : t("auto"));
        ui.navTab = "bookings";
        saveState(result.state);
        return;
      }
      if (form.dataset.review) { const result = core.submitReview(state, form.dataset.review, formObject(form)); delete ui.rating[form.dataset.review]; setMessage(t("reviewDone")); saveState(result.state); return; }
      if (form.dataset.price) { const result = core.updatePackagePrice(state, form.dataset.price, formObject(form).price); setMessage(t("update")); saveState(result.state); return; }
      if (form.dataset.assign) { const input = formObject(form); const result = core.assignBooking(state, form.dataset.assign, input.worker_id); setMessage(t("update")); saveState(result.state); return; }
      if (form.dataset.laundry) { const input = formObject(form); const result = core.updateLaundryTracking(state, form.dataset.laundry, input.pickup_status, input.delivery_status); setMessage(t("update")); saveState(result.state); return; }
    } catch (error) { setMessage(error.message); render(); }
  });

  render();
})();
