/* ============================================================
   Home page — hero search, featured professionals, categories
   ============================================================ */

(function () {
  const grid = document.getElementById("featuredGrid");
  const chipsRow = document.getElementById("heroChips");
  const input = document.getElementById("heroSearch");
  const findBtn = document.getElementById("findBtn");
  const findLabel = document.getElementById("findLabel");
  const understoodSlot = document.getElementById("understoodSlot");
  const enquireTop = document.getElementById("enquireTop");
  const enquireTopBtn = document.getElementById("enquireTopBtn");
  const enquireTopLabel = document.getElementById("enquireTopLabel");
  const title = document.getElementById("featuredTitle");
  const sub = document.getElementById("featuredSub");

  let activeResults = null;

  /* chips */
  SITE.suggestions.forEach((s) => {
    const b = document.createElement("button");
    b.className = "chip";
    b.type = "button";
    b.textContent = s;
    b.addEventListener("click", () => {
      input.value = s;
      runSearch(s);
    });
    chipsRow.appendChild(b);
  });

  /* categories */
  const catGrid = document.getElementById("categoryGrid");
  catGrid.innerHTML = CATEGORIES.map(
    (c) => `
      <a class="cat-card glass reveal" href="discover.html?category=${encodeURIComponent(c.name)}">
        <div class="cat-icon">${svgIcon(c.icon)}</div>
        <h3>${c.name}</h3>
        <p>${c.description}</p>
      </a>`
  ).join("");

  /* featured professionals */
  function renderFeatured() {
    activeResults = null;
    title.textContent = "Featured professionals";
    sub.textContent = "Verified experts trusted by your community";
    enquireTop.style.display = "none";
    grid.innerHTML = PROFESSIONALS.slice(0, 6).map((p) => professionalCard(p)).join("");
    initReveal(grid);
  }

  function renderResults(matches) {
    activeResults = matches;
    title.textContent = "AI-matched professionals";
    sub.textContent = "Ranked by compatibility with your need";
    grid.innerHTML = matches
      .map((m) =>
        professionalCard(m.professional, { matchScore: m.score, reasons: m.reasons })
      )
      .join("");
    initReveal(grid);
    if (matches.length) {
      enquireTop.style.display = "block";
      enquireTopLabel.textContent = `Enquire to top ${Math.min(5, matches.length)} matches`;
    } else {
      enquireTop.style.display = "none";
    }
  }

  function renderUnderstood(result) {
    understoodSlot.innerHTML = `
      <div class="glass fade-in" style="margin-top:1rem;border-radius:1rem;padding:1rem;display:flex;align-items:flex-start;gap:.75rem;text-align:left">
        <div style="width:2.25rem;height:2.25rem;border-radius:999px;background:rgba(227,179,74,.2);display:flex;align-items:center;justify-content:center;flex:0 0 auto;color:var(--accent)">
          ${svgIcon("sparkles")}
        </div>
        <div style="flex:1">
          <p class="tiny uppercase muted">I understood</p>
          <p class="small" style="margin-top:.15rem">${result.understood}</p>
        </div>
        <button class="tiny muted" id="clearSearch">Clear</button>
      </div>`;
    document.getElementById("clearSearch").addEventListener("click", () => {
      understoodSlot.innerHTML = "";
      input.value = "";
      renderFeatured();
    });
  }

  function runSearch(text) {
    const q = (text || "").trim();
    if (!q) return;
    findBtn.disabled = true;
    findLabel.textContent = "Matching…";
    setTimeout(() => {
      const result = parseNeed(q);
      renderUnderstood(result);
      renderResults(result.matches);
      findBtn.disabled = false;
      findLabel.textContent = "Find";
      document.getElementById("featured").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 550);
  }

  findBtn.addEventListener("click", () => runSearch(input.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runSearch(input.value);
  });

  /* voice search — falls back to a sample query like the original app */
  document.getElementById("voiceBtn").addEventListener("click", () => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      const sample = "I need an electrician near me today";
      input.value = sample;
      runSearch(sample);
      toast("Voice search isn’t available in this browser — used a sample query.");
      return;
    }
    const rec = new Recognition();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.onresult = (event) => {
      const text = event.results[0][0].transcript;
      input.value = text;
      runSearch(text);
    };
    rec.onerror = () => toast("Couldn’t hear that — please try again.");
    rec.start();
  });

  enquireTopBtn.addEventListener("click", () => {
    if (!activeResults) return;
    openEnquiry(
      activeResults.slice(0, 5).map((m) => m.professional),
      understoodSlot.querySelector(".small")?.textContent || ""
    );
  });

  /* whatsapp share */
  const wa = document.getElementById("whatsappShare");
  wa.href = `https://wa.me/?text=${encodeURIComponent(
    `Find the right professional near you with FindWithLexRa — ${window.location.origin}`
  )}`;

  renderFeatured();
})();
