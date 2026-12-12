/* ============================================================
   Discover page — search, filters, multi-select enquiry
   ============================================================ */

(function () {
  const grid = document.getElementById("discoverGrid");
  const emptyState = document.getElementById("emptyState");
  const resultCount = document.getElementById("resultCount");
  const selectionBar = document.getElementById("selectionBar");
  const selectionCount = document.getElementById("selectionCount");
  const understoodSlot = document.getElementById("understoodSlot");
  const input = document.getElementById("discoverSearch");
  const findBtn = document.getElementById("discoverFind");

  const params = new URLSearchParams(window.location.search);
  const state = {
    category: params.get("category") || "",
    availability: "",
    sort: "rating",
    radius: 10,
  };
  let aiResults = null;
  const selected = new Set();

  /* category options */
  const catSelect = document.getElementById("filterCategory");
  catSelect.innerHTML =
    '<option value="">All categories</option>' +
    CATEGORIES.map((c) => `<option value="${c.name}">${c.name}</option>`).join("");
  catSelect.value = state.category;

  function visibleProfessionals() {
    let list = aiResults && aiResults.matches.length
      ? aiResults.matches.map((m) => ({ ...m.professional, matchScore: m.score, matchReasons: m.reasons }))
      : PROFESSIONALS.map((p) => ({ ...p }));

    if (state.category) list = list.filter((p) => p.category === state.category);
    if (state.availability) list = list.filter((p) => p.availability_status === state.availability);
    if (state.radius) list = list.filter((p) => (p.distance_miles || 0) <= state.radius);

    if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    else if (state.sort === "distance") list.sort((a, b) => (a.distance_miles || 0) - (b.distance_miles || 0));
    else if (state.sort === "trust") list.sort((a, b) => b.trust_score - a.trust_score);
    else if (state.sort === "experience") list.sort((a, b) => b.experience_years - a.experience_years);
    return list;
  }

  function render() {
    const list = visibleProfessionals();
    resultCount.textContent = `${list.length} professional${list.length === 1 ? "" : "s"} found`;
    emptyState.style.display = list.length ? "none" : "block";
    grid.innerHTML = list
      .map((p) =>
        professionalCard(p, {
          selectable: true,
          selected: selected.has(p.id),
          matchScore: p.matchScore,
          reasons: p.matchReasons,
        })
      )
      .join("");
    initReveal(grid);
  }

  function syncSelectionBar() {
    selectionBar.style.display = selected.size ? "flex" : "none";
    selectionCount.textContent = String(selected.size);
  }

  function renderUnderstood(result) {
    understoodSlot.innerHTML = `
      <div class="glass fade-in" style="margin-top:1rem;border-radius:.85rem;padding:.8rem 1rem;display:flex;align-items:flex-start;gap:.6rem">
        <span style="color:var(--accent);flex:0 0 auto;display:inline-flex">${svgIcon("sparkles")}</span>
        <p class="small" style="flex:1">${result.understood}</p>
        <button class="tiny muted" id="clearAi">Clear</button>
      </div>`;
    document.getElementById("clearAi").addEventListener("click", () => {
      aiResults = null;
      understoodSlot.innerHTML = "";
      input.value = "";
      render();
    });
  }

  function runSearch(text) {
    const q = (text || "").trim();
    if (!q) return;
    findBtn.disabled = true;
    setTimeout(() => {
      aiResults = parseNeed(q);
      renderUnderstood(aiResults);
      render();
      findBtn.disabled = false;
    }, 500);
  }

  findBtn.addEventListener("click", () => runSearch(input.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runSearch(input.value);
  });
  input.value = params.get("q") || "";
  if (input.value) runSearch(input.value);

  document.getElementById("discoverVoice").addEventListener("click", () => {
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

  /* filters */
  catSelect.addEventListener("change", (e) => {
    state.category = e.target.value;
    render();
  });
  document.getElementById("filterAvailability").addEventListener("change", (e) => {
    state.availability = e.target.value;
    render();
  });
  document.getElementById("filterSort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });
  document.getElementById("filterRadius").addEventListener("change", (e) => {
    state.radius = Number(e.target.value);
    render();
  });

  /* selection */
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    const id = btn.dataset.select;
    if (selected.has(id)) selected.delete(id);
    else selected.add(id);
    const on = selected.has(id);
    btn.classList.toggle("checked", on);
    btn.setAttribute("aria-pressed", String(on));
    syncSelectionBar();
  });

  document.getElementById("clearSelection").addEventListener("click", () => {
    selected.clear();
    syncSelectionBar();
    render();
  });

  document.getElementById("sendEnquiry").addEventListener("click", () => {
    const pros = PROFESSIONALS.filter((p) => selected.has(p.id));
    openEnquiry(pros, aiResults ? aiResults.understood : "");
  });

  render();
  syncSelectionBar();
})();
