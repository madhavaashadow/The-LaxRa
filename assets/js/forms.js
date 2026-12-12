/* ============================================================
   Forms — auth, pricing, profile wizard, review
   Static copy: forms validate and explain what needs a backend.
   ============================================================ */

(function () {
  const NOTES = {
    login: "Sign-in needs the FindWithLexRa backend — this copy is front-end only.",
    register: "Account creation needs the FindWithLexRa backend — this copy is front-end only.",
    forgot: "Reset emails need the FindWithLexRa backend — this copy is front-end only.",
  };

  function showError(err, text) {
    if (!err) return;
    err.textContent = text;
    err.classList.add("show");
  }

  function showNotice(form, text) {
    let note = form.querySelector(".demo-notice");
    if (!note) {
      note = document.createElement("p");
      note.className = "demo-notice form-note";
      note.style.color = "var(--accent)";
      form.appendChild(note);
    }
    note.textContent = text;
    toast(text);
  }

  /* demo auth forms */
  document.querySelectorAll("[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = form.querySelector(".form-error");
      const empty = [...form.querySelectorAll("[required]")].find((el) => !el.value.trim());
      if (empty) {
        showError(err, "Please fill in all required fields.");
        empty.focus();
        return;
      }
      const pwd = form.querySelector('[name="password"]');
      const confirm = form.querySelector('[name="confirm"]');
      if (pwd && confirm && pwd.value !== confirm.value) {
        showError(err, "Passwords do not match.");
        return;
      }
      err.classList.remove("show");
      showNotice(form, NOTES[form.dataset.demoForm] || "This form needs the backend.");
    });
  });

  document.querySelectorAll("[data-google]").forEach((btn) =>
    btn.addEventListener("click", () => toast("Google sign-in needs the FindWithLexRa backend."))
  );

  document.querySelectorAll("[data-plan]").forEach((btn) =>
    btn.addEventListener("click", () =>
      toast(`${btn.dataset.plan} subscription needs billing — this copy is front-end only.`)
    )
  );

  /* ---------- profile wizard ---------- */
  const wizard = document.getElementById("profileWizard");
  if (wizard) {
    const form = document.getElementById("wizardForm");
    const err = form.querySelector(".form-error");
    const panels = [...wizard.querySelectorAll(".wizard-panel")];
    const dots = [...wizard.querySelectorAll(".wizard-dot")];
    const backBtn = document.getElementById("wizardBack");
    const nextBtn = document.getElementById("wizardNext");
    const done = document.getElementById("wizardDone");
    let step = 1;

    const catSelect = document.getElementById("profileCategory");
    catSelect.innerHTML =
      '<option value="">Select category</option>' +
      CATEGORIES.map((c) => `<option value="${c.name}">${c.name}</option>`).join("");

    function showStep() {
      panels.forEach((p) => p.classList.toggle("active", Number(p.dataset.step) === step));
      dots.forEach((d, i) => d.classList.toggle("active", i < step));
      backBtn.disabled = step === 1;
      nextBtn.textContent = step === 3 ? "Finish" : "Continue";
      err.classList.remove("show");
      wizard.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function validateStep() {
      const panel = panels[step - 1];
      const required = [...panel.querySelectorAll("[required]")];
      const empty = required.find((el) => !el.value.trim());
      if (empty) {
        showError(err, "Please fill in the required fields for this step.");
        empty.focus();
        return false;
      }
      return true;
    }

    nextBtn.addEventListener("click", () => {
      if (!validateStep()) return;
      if (step < 3) {
        step += 1;
        showStep();
      } else {
        form.style.display = "none";
        done.style.display = "block";
      }
    });

    backBtn.addEventListener("click", () => {
      if (step > 1) {
        step -= 1;
        showStep();
      }
    });

    /* draft bio */
    document.getElementById("draftBio").addEventListener("click", () => {
      const name = form.querySelector('[name="name"]').value.trim();
      const role = form.querySelector('[name="subcategory"]').value.trim();
      const cat = form.querySelector('[name="category"]').value;
      const exp = form.querySelector('[name="experience"]').value;
      const city = form.querySelector('[name="city"]').value.trim();
      form.querySelector('[name="bio"]').value =
        `${name || "I"} ${role ? `am a ${role}` : `work in ${cat || "professional services"}`}${city ? ` based in ${city}` : ""}${exp ? ` with ${exp}+ years of experience` : ""}. I focus on dependable, high-quality work and clear communication, and I’m available for new enquiries.`;
      toast("Draft added — edit it to sound like you.");
    });

    /* tag inputs */
    const tags = {};
    wizard.querySelectorAll("[data-tag-input]").forEach((input) => {
      const key = input.dataset.tagInput;
      tags[key] = [];
      const list = wizard.querySelector(`[data-tag-list="${key}"]`);
      const addBtn = wizard.querySelector(`[data-tag-add="${key}"]`);

      const render = () => {
        list.innerHTML = tags[key]
          .map((t, i) => `<span class="tag">${t}<button type="button" data-remove="${i}" aria-label="Remove ${t}">×</button></span>`)
          .join("");
      };
      const add = () => {
        const v = input.value.trim();
        if (!v) return;
        if (!tags[key].includes(v)) tags[key].push(v);
        input.value = "";
        render();
      };
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          add();
        }
      });
      addBtn.addEventListener("click", add);
      list.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-remove]");
        if (!btn) return;
        tags[key].splice(Number(btn.dataset.remove), 1);
        render();
      });
    });

    /* file previews */
    wizard.querySelectorAll("[data-photo]").forEach((input) => {
      input.addEventListener("change", () => {
        const file = input.files && input.files[0];
        if (!file) return;
        const preview = document.getElementById(input.dataset.photo === "photo" ? "photoPreview" : "coverPreview");
        preview.src = URL.createObjectURL(file);
        preview.style.display = "block";
      });
    });

    showStep();
  }

  /* ---------- review form ---------- */
  const reviewForm = document.getElementById("reviewForm");
  if (reviewForm) {
    const select = document.getElementById("reviewProfessional");
    select.innerHTML += PROFESSIONALS.map(
      (p) => `<option value="${p.slug}">${p.name} — ${p.subcategory}</option>`
    ).join("");

    const preset = new URLSearchParams(window.location.search).get("pro");
    if (preset) select.value = preset;

    const picker = document.getElementById("starPicker");
    const ratingInput = reviewForm.querySelector('[name="rating"]');
    picker.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-star]");
      if (!btn) return;
      const value = Number(btn.dataset.star);
      ratingInput.value = String(value);
      picker.querySelectorAll("[data-star]").forEach((b) => {
        b.classList.toggle("on", Number(b.dataset.star) <= value);
      });
    });

    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = reviewForm.querySelector(".form-error");
      if (!select.value) {
        showError(err, "Please choose the professional you’re reviewing.");
        return;
      }
      if (Number(ratingInput.value) < 1) {
        showError(err, "Please choose a star rating.");
        return;
      }
      if (!reviewForm.querySelector('[name="body"]').value.trim()) {
        showError(err, "Please write your review.");
        return;
      }
      err.classList.remove("show");
      showNotice(reviewForm, "Thanks — reviews are stored by the backend, so this copy can’t submit yet.");
    });
  }
})();
