/* ============================================================
   FindWithLexRa — shared UI
   Header/footer, icons, professional cards, enquiry modal,
   share sheet, toasts and scroll reveals.
   ============================================================ */

const ICONS = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
  sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
  'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
  send: '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  brain: '<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/>',
  'heart-pulse': '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  sofa: '<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v2"/><path d="M19 18v2"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  'hard-hat': '<path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1z"/><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"/><path d="M4 15v-3a6 6 0 0 1 6-6"/><path d="M14 6a6 6 0 0 1 6 6v3"/>',
  laptop: '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  'circle-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  sliders: '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  'badge-check': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
  'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
  menu: '<path d="M4 12h16"/><path d="M4 6h16"/><path d="M4 18h16"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  whatsapp: '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/>',
};

function svgIcon(name, cls = "") {
  const inner = ICONS[name] || ICONS.sparkles;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${inner}</svg>`;
}

function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = svgIcon(el.dataset.icon, el.dataset.iconClass || "");
    el.removeAttribute("data-icon");
  });
}

/* ---------- page chrome ---------- */
function renderChrome() {
  const base = document.body.dataset.base || "";
  const headerSlot = document.getElementById("site-header");
  const footerSlot = document.getElementById("site-footer");

  if (headerSlot) {
    headerSlot.outerHTML = `
      <header class="site-header" id="siteHeader">
        <div class="container nav-inner">
          <a class="brand" href="${base}INDEX.HTML" aria-label="FindWithLexRa home">
            <img src="${base}assets/img/logo.jpeg" alt="FindWithLexRa">
            <span class="brand-tagline">${SITE.tagline}</span>
          </a>
          <nav class="nav-links" aria-label="Main">
            <a href="${base}discover.html">Discover</a>
            <a href="${base}INDEX.HTML#how">How it works</a>
            <a href="${base}INDEX.HTML#categories">Categories</a>
            <a href="${base}INDEX.HTML#trust">Trust</a>
          </nav>
          <div class="nav-actions">
            <button class="icon-btn" data-share title="Share FindWithLexRa" aria-label="Share FindWithLexRa">${svgIcon("share")}</button>
            <a class="link-list" href="${base}create-profile.html">List as Professional</a>
            <a class="link-signup" href="${base}register.html">Sign up</a>
            <a class="btn btn-primary btn-sm" href="${base}login.html">Sign in</a>
            <button class="icon-btn nav-toggle" data-drawer-toggle aria-label="Open menu" aria-expanded="false">${svgIcon("menu")}</button>
          </div>
        </div>
      </header>
      <div class="drawer" id="siteDrawer">
        <a href="${base}discover.html">Discover</a>
        <a href="${base}INDEX.HTML#how">How it works</a>
        <a href="${base}INDEX.HTML#categories">Categories</a>
        <a href="${base}INDEX.HTML#trust">Trust</a>
        <a href="${base}create-profile.html">List as Professional</a>
        <a href="${base}register.html">Sign up</a>
        <a class="btn btn-primary btn-block" href="${base}login.html">Sign in</a>
      </div>`;
  }

  if (footerSlot) {
    footerSlot.outerHTML = `
      <footer class="site-footer">
        <div class="container footer-inner">
          <a class="brand" href="${base}INDEX.HTML">
            <img src="${base}assets/img/logo.jpeg" alt="FindWithLexRa">
            <span class="brand-tagline">${SITE.tagline}</span>
          </a>
          <p>${SITE.copyright}</p>
        </div>
      </footer>`;
  }

  const header = document.getElementById("siteHeader");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const toggle = document.querySelector("[data-drawer-toggle]");
  const drawer = document.getElementById("siteDrawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
  }
}

/* ---------- cards ---------- */
function professionalCard(p, opts = {}) {
  const base = document.body.dataset.base || "";
  const a = availability(p.availability_status);
  const band = trustBand(p.trust_score);
  const bandColor = { "text-emerald": "var(--primary-strong)", "text-amber": "var(--accent)", "text-sky": "var(--sky)", "text-zinc": "var(--muted)" }[band.color];

  return `
    <article class="pro-card glass reveal">
      <div class="pro-cover">
        <img src="${base}${p.cover_image || p.photo}" alt="" loading="lazy">
        <div class="pro-cover-badges">
          ${p.is_featured ? '<span class="badge badge-featured">Featured</span>' : ""}
          ${p.is_sponsored ? '<span class="badge badge-sponsored">Sponsored</span>' : ""}
          ${opts.matchScore ? `<span class="badge badge-match">${opts.matchScore}% Match</span>` : ""}
        </div>
        <div class="pro-cover-status">
          <span class="badge badge-neutral"><span class="dot ${a.dot}"></span>${a.label}</span>
        </div>
      </div>
      ${opts.selectable ? `<button class="pro-select ${opts.selected ? "checked" : ""}" data-select="${p.id}" aria-label="Select ${p.name}" aria-pressed="${opts.selected ? "true" : "false"}"></button>` : ""}
      <div class="pro-body">
        <div class="pro-head">
          <div class="pro-avatar"><img src="${base}${p.photo}" alt="${p.name}"></div>
          <div class="pro-name">
            <h3>${p.name}</h3>
            <p>${p.subcategory}</p>
          </div>
        </div>
        <div class="pro-meta">
          <span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
            <span class="val">${formatRating(p.rating)}</span> (${p.reviews_count})</span>
          <span>${svgIcon("shield-check")}<span style="color:${bandColor}">${band.label}</span> · ${p.trust_score}</span>
        </div>
        <div class="pro-loc">
          <span>${formatDistance(p.distance_miles)} away</span>
          <span>·</span>
          <span>${p.experience_years} yrs exp</span>
          <span>·</span>
          <span>${p.city}</span>
        </div>
        ${p.skills.length ? `<div class="pro-skills">${p.skills.slice(0, 3).map((s) => `<span>${s}</span>`).join("")}</div>` : ""}
        ${
          opts.reasons && opts.reasons.length
            ? `<div class="pro-why"><h4>Why this match</h4><ul>${opts.reasons
                .slice(0, 2)
                .map((r) => `<li>${r}</li>`)
                .join("")}</ul></div>`
            : ""
        }
      </div>
      <a class="pro-link" href="${base}professional/${p.slug}.html" aria-label="View ${p.name} profile"></a>
    </article>`;
}

/* ---------- toast ---------- */
let toastTimer;
function toast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = message;
  requestAnimationFrame(() => el.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
}

/* ---------- share ---------- */
function openShare() {
  const url = window.location.href.split("#")[0];
  const data = {
    title: "FindWithLexRa",
    text: "Find the right professional near you with FindWithLexRa",
    url,
  };
  if (navigator.share) {
    navigator.share(data).catch(() => {});
    return;
  }
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => toast("Link copied to clipboard"), () => toast(url));
    return;
  }
  toast(url);
}

/* ---------- enquiry modal ---------- */
let enquiryState = { list: [], prefill: "" };

function enquiryModalMarkup() {
  return `
    <div class="modal-overlay" id="enquiryOverlay" role="dialog" aria-modal="true" aria-labelledby="enquiryTitle">
      <div class="modal glass-strong">
        <div class="modal-head">
          <div>
            <h3 id="enquiryTitle">Send Enquiry</h3>
            <p id="enquiryTo"></p>
          </div>
          <button class="icon-btn" data-close-enquiry aria-label="Close enquiry form">${svgIcon("x")}</button>
        </div>
        <div id="enquiryContent"></div>
      </div>
    </div>`;
}

function openEnquiry(list, prefill = "") {
  enquiryState = { list: list || [], prefill };
  let overlay = document.getElementById("enquiryOverlay");
  if (!overlay) {
    document.body.insertAdjacentHTML("beforeend", enquiryModalMarkup());
    overlay = document.getElementById("enquiryOverlay");
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeEnquiry();
    });
    overlay.querySelector("[data-close-enquiry]").addEventListener("click", closeEnquiry);
  }

  const to = document.getElementById("enquiryTo");
  const names = enquiryState.list.slice(0, 4).map((p) => p.name);
  to.innerHTML = enquiryState.list.length
    ? `${svgIcon("users")} To ${names.join(", ")}${enquiryState.list.length > 4 ? ` +${enquiryState.list.length - 4} more` : ""}`
    : "";

  document.getElementById("enquiryContent").innerHTML = `
    <div class="modal-body">
      <div class="form-grid form-grid-2">
        <label class="field"><span class="label">Your name *</span><input class="input" name="user_name" placeholder="Your name"></label>
        <label class="field"><span class="label">Contact *</span><input class="input" name="contact" placeholder="Phone / Email"></label>
      </div>
      <div class="form-grid form-grid-2">
        <label class="field"><span class="label">Location</span><input class="input" name="location" placeholder="Area / City" value="${SITE.location}"></label>
        <label class="field"><span class="label">Budget (optional)</span><input class="input" name="budget" placeholder="e.g. ₹5,000"></label>
      </div>
      <label class="field"><span class="label">Service required *</span><input class="input" name="service_required" placeholder="e.g. Interior designer for 2BHK" value="${enquiryState.prefill.replace(/"/g, "&quot;")}"></label>
      <div class="field">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <span class="label" style="margin:0">Description</span>
          <button type="button" class="btn-text tiny" data-draft>${svgIcon("sparkles")} Draft with AI</button>
        </div>
        <textarea class="textarea" name="description" rows="3" placeholder="Describe what you need…"></textarea>
      </div>
      <div class="form-grid form-grid-2">
        <label class="field"><span class="label">Preferred date</span><input class="input" type="date" name="preferred_date"></label>
        <label class="field"><span class="label">Preferred time</span><input class="input" type="time" name="preferred_time"></label>
      </div>
      <label class="field"><span class="label">Urgency</span>
        <select class="select" name="urgency">
          <option value="flexible">Flexible</option>
          <option value="this_week">This week</option>
          <option value="today">Today</option>
          <option value="urgent">Urgent</option>
        </select>
      </label>
      <div class="form-error" id="enquiryError"></div>
      <button class="btn btn-primary btn-block" data-send-enquiry>${svgIcon("send")} Send Enquiry</button>
      <p class="form-note">This is a static copy of the site — enquiries are demonstrated in the browser only.</p>
    </div>`;

  const body = document.getElementById("enquiryContent");
  body.querySelector("[data-draft]").addEventListener("click", () => {
    const name = body.querySelector('[name="user_name"]').value.trim();
    const service = body.querySelector('[name="service_required"]').value.trim() || "the service I need";
    const location = body.querySelector('[name="location"]').value.trim() || SITE.location;
    const urgency = body.querySelector('[name="urgency"]').value;
    const when = { flexible: "at a convenient time", this_week: "sometime this week", today: "today", urgent: "as soon as possible" }[urgency];
    body.querySelector('[name="description"]').value = `${name ? name + " here. " : ""}I am looking for ${service} near ${location}. I would like to connect ${when} and would appreciate a quote and availability.`;
  });
  body.querySelector("[data-send-enquiry]").addEventListener("click", () => {
    const val = (n) => body.querySelector(`[name="${n}"]`).value.trim();
    const err = document.getElementById("enquiryError");
    if (!val("user_name") || !val("contact") || !val("service_required")) {
      err.textContent = "Please fill in your name, contact and the service required.";
      err.classList.add("show");
      return;
    }
    const count = enquiryState.list.length || 1;
    body.innerHTML = `
      <div class="modal-success">
        ${svgIcon("circle-check")}
        <h4>Enquiry sent</h4>
        <p>${count} ${count === 1 ? "professional" : "professionals"} will respond shortly.</p>
      </div>`;
    setTimeout(closeEnquiry, 2200);
  });

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  body.querySelector('[name="user_name"]').focus();
}

function closeEnquiry() {
  const overlay = document.getElementById("enquiryOverlay");
  if (!overlay) return;
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

/* ---------- reveal ---------- */
function initReveal(root = document) {
  const items = root.querySelectorAll(".reveal:not(.in)");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- boot ---------- */
function initSite() {
  renderChrome();
  hydrateIcons();
  initReveal();
  document.addEventListener("click", (e) => {
    const share = e.target.closest("[data-share]");
    if (share) openShare();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSite);
} else {
  initSite();
}
