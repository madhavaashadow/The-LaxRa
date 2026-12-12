/* ============================================================
   Professional profile — rendered from the site data by slug
   ============================================================ */

(function () {
  const slug = document.body.dataset.slug;
  const p = professionalBySlug(slug);
  const root = document.getElementById("profileRoot");
  if (!p) {
    root.innerHTML = `
      <div class="container page-top">
        <div class="empty-state glass">
          <h1 class="section-title">Profile not found</h1>
          <p class="mt-1">This professional isn’t listed any more.</p>
          <a class="btn btn-primary mt-3" href="../discover.html">Browse professionals</a>
        </div>
      </div>`;
    return;
  }

  const av = availability(p.availability_status);
  const band = trustBand(p.trust_score);
  const bandColor = { "text-emerald": "var(--primary-strong)", "text-amber": "var(--accent)", "text-sky": "var(--sky)", "text-zinc": "var(--muted)" }[band.color];
  const level = VERIFICATION_LEVELS[p.verification_level - 1] || VERIFICATION_LEVELS[0];
  const matchScore = 98;

  document.title = `${p.name} — ${p.subcategory} in ${p.city} | FindWithLexRa`;

  const reasonList = [
    "Nearby from your location",
    av.label,
    `${p.experience_years} ${p.experience_years === 1 ? "year" : "years"} of experience`,
    `Completed ${p.completed_projects} similar projects`,
    `${formatRating(p.rating)} rating from ${p.reviews_count} reviews`,
    `Verified profile — Level ${p.verification_level}`,
  ];

  const emptyRow = (text) => `<p class="small muted">${text}</p>`;

  root.innerHTML = `
    <section class="profile-hero">
      <div class="profile-cover">
        ${p.cover_image ? `<img src="../${p.cover_image}" alt="">` : ""}
      </div>
      <div class="container">
        <div class="profile-head">
          <div class="flex items-start justify-between wrap gap-2">
            <div class="profile-avatar"><img src="../${p.photo}" alt="${p.name}"></div>
            <div class="flex items-center gap-1" style="padding-top:.5rem">
              <button class="icon-btn" id="saveBtn" title="Save professional" aria-label="Save professional" aria-pressed="false">${svgIcon("bookmark")}</button>
              <button class="icon-btn" data-share title="Share this profile" aria-label="Share this profile">${svgIcon("share")}</button>
              <a class="btn-text small" href="../discover.html">← Discover</a>
            </div>
          </div>

          <div class="profile-name">
            <h1>${p.name}</h1>
            <span class="badge badge-neutral"><span class="dot ${av.dot}"></span>${av.label}</span>
          </div>
          <p class="profile-role">${p.subcategory} · ${p.category}</p>

          <div class="profile-meta">
            <span><svg viewBox="0 0 24 24" fill="currentColor" style="color:var(--accent)"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
              <span class="val" style="color:var(--foreground)">${formatRating(p.rating)}</span> (${p.reviews_count})</span>
            <span>${svgIcon("map-pin")} ${p.area}, ${p.city}</span>
            <span>${svgIcon("briefcase")} ${p.experience_years} ${p.experience_years === 1 ? "yr" : "yrs"}</span>
            <span>${svgIcon("shield-check")} <span style="color:${bandColor}">${band.label}</span> · ${p.trust_score}</span>
            <span>${svgIcon("clock")} Responds in ~${p.response_time_hours}h</span>
          </div>

          <div class="profile-actions">
            <button class="btn btn-primary" id="enquiryBtn">${svgIcon("send")} Send Enquiry</button>
            <button class="btn btn-ghost" id="messageBtn">${svgIcon("message")} Message ${p.name.split(" ")[0]}</button>
            <a class="btn btn-ghost" target="_blank" rel="noreferrer"
              href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.area} ${p.city}`)}">
              ${svgIcon("navigation")} Open in maps
            </a>
          </div>

          <nav class="tabs" aria-label="Profile sections">
            <button class="tab active" data-tab="overview">Overview</button>
            <button class="tab" data-tab="portfolio">Portfolio</button>
            <button class="tab" data-tab="reviews">Reviews (${p.reviews_count})</button>
            <button class="tab" data-tab="services">Services</button>
          </nav>
        </div>

        <div class="profile-layout">
          <div>
            <section class="tab-panel active" data-panel="overview">
              <h2 class="section-title" style="font-size:1.4rem;margin-bottom:.75rem">About</h2>
              <div class="about-box glass">${p.bio || "This professional hasn’t added a bio yet."}</div>

              <div class="info-grid mt-3">
                <div class="info-card glass">
                  <div class="info-label">${svgIcon("graduation-cap")} Qualifications</div>
                  ${p.qualifications.length ? `<ul class="check-list">${p.qualifications.map((q) => `<li>${svgIcon("check")}${q}</li>`).join("")}</ul>` : emptyRow("No qualifications added yet.")}
                </div>
                <div class="info-card glass">
                  <div class="info-label">${svgIcon("badge-check")} Certifications</div>
                  ${p.certifications.length ? `<ul class="check-list">${p.certifications.map((c) => `<li>${svgIcon("check")}${c}</li>`).join("")}</ul>` : emptyRow("No certifications added yet.")}
                </div>
                <div class="info-card glass">
                  <div class="info-label">${svgIcon("globe")} Languages</div>
                  ${p.languages.length ? `<div class="flex wrap gap-1">${p.languages.map((l) => `<span class="badge badge-primary">${l}</span>`).join("")}</div>` : emptyRow("No languages listed yet.")}
                </div>
                <div class="info-card glass">
                  <div class="info-label">${svgIcon("clock")} Working hours</div>
                  <p class="small">• ${p.working_hours}</p>
                </div>
              </div>

              <h2 class="section-title" style="font-size:1.4rem;margin:1.75rem 0 .75rem">Skills &amp; Specializations</h2>
              <div class="info-card glass">
                ${p.skills.length ? `<div class="flex wrap gap-1">${p.skills.map((s) => `<span class="badge badge-neutral">${s}</span>`).join("")}</div>` : emptyRow("No skills added yet.")}
              </div>

              <h2 class="section-title" style="font-size:1.4rem;margin:1.75rem 0 .75rem">Service areas</h2>
              <div class="flex wrap gap-1">
                ${p.service_areas.map((a) => `<span class="badge badge-primary">${svgIcon("map-pin")} ${a}</span>`).join("")}
              </div>
            </section>

            <section class="tab-panel" data-panel="portfolio">
              <h2 class="section-title" style="font-size:1.4rem;margin-bottom:.75rem">Portfolio</h2>
              <div class="info-card glass center" style="padding:3rem 1.5rem">
                <p class="small muted">No portfolio items yet.</p>
              </div>
            </section>

            <section class="tab-panel" data-panel="reviews">
              <h2 class="section-title" style="font-size:1.4rem;margin-bottom:.75rem">Reviews (${p.reviews_count})</h2>
              <div class="info-card glass center" style="padding:3rem 1.5rem">
                <p class="small muted">No reviews yet. Worked with ${p.name}?</p>
                <a class="btn btn-ghost btn-sm mt-2" href="../submit-review.html?pro=${p.slug}">Write a review</a>
              </div>
            </section>

            <section class="tab-panel" data-panel="services">
              <h2 class="section-title" style="font-size:1.4rem;margin-bottom:.75rem">Services</h2>
              <div class="info-card glass">
                <div class="glance-row"><span>Price range</span><span>₹${p.price_range}</span></div>
                <div class="glance-row"><span>Availability</span><span>${av.label}</span></div>
                <div class="glance-row"><span>Working hours</span><span>${p.working_hours}</span></div>
                <div class="glance-row"><span>Response time</span><span>~${p.response_time_hours} hours</span></div>
                <div class="glance-row"><span>Service areas</span><span>${p.service_areas.join(", ")}</span></div>
              </div>
            </section>
          </div>

          <aside class="profile-side">
            <div class="info-card glass">
              <h3>Why this professional?</h3>
              <p class="match-score text-gradient-emerald">${matchScore}%</p>
              <p class="tiny uppercase muted" style="margin-top:-.25rem">Match score</p>
              <ul class="check-list">
                ${reasonList.map((r) => `<li>${svgIcon("check")}<span>${r}</span></li>`).join("")}
              </ul>
            </div>

            <div class="info-card glass">
              <div class="flex items-center justify-between">
                <h3 style="margin:0">Trust Score</h3>
                <span class="badge badge-neutral" style="color:${bandColor}">${band.label}</span>
              </div>
              <p class="match-score" style="margin-top:.5rem">${p.trust_score}<span class="small muted"> / 100</span></p>
              <div class="progress"><span style="width:${p.trust_score}%"></span></div>
              <p class="tiny uppercase muted" style="margin-top:1rem">Verification</p>
              <div class="flex items-center gap-1 mt-1">
                <span class="badge badge-primary">${p.verification_level}</span>
                <span class="small">${level}</span>
              </div>
              <p class="form-note">Account verified</p>
            </div>

            <div class="info-card glass">
              <h3>At a glance</h3>
              <div class="glance-row"><span>Experience</span><span>${p.experience_years} ${p.experience_years === 1 ? "year" : "years"}</span></div>
              <div class="glance-row"><span>Completed</span><span>${p.completed_projects}+</span></div>
              <div class="glance-row"><span>Response time</span><span>~${p.response_time_hours}h</span></div>
              <div class="glance-row"><span>Tier</span><span style="text-transform:capitalize">${p.subscription_tier}</span></div>
            </div>

            <button class="btn btn-primary btn-block" id="enquiryBtnSide">${svgIcon("send")} Send Enquiry</button>
          </aside>
        </div>
      </div>
    </section>`;

  /* tabs */
  root.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      root.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === tab));
      root.querySelectorAll(".tab-panel").forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.panel === tab.dataset.tab);
      });
    });
  });

  /* enquiry */
  const openProfileEnquiry = () =>
    openEnquiry([p], p.subcategory ? `${p.subcategory} needed` : "");
  document.getElementById("enquiryBtn").addEventListener("click", openProfileEnquiry);
  document.getElementById("enquiryBtnSide").addEventListener("click", openProfileEnquiry);

  document.getElementById("messageBtn").addEventListener("click", () =>
    toast("Messaging needs the FindWithLexRa backend — this copy is front-end only.")
  );

  /* save */
  const saveBtn = document.getElementById("saveBtn");
  saveBtn.addEventListener("click", () => {
    const on = saveBtn.getAttribute("aria-pressed") !== "true";
    saveBtn.setAttribute("aria-pressed", String(on));
    saveBtn.style.color = on ? "var(--accent)" : "";
    toast(on ? "Saved to your shortlist" : "Removed from your shortlist");
  });

  initReveal(root);
})();
