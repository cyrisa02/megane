// Validation temps réel + soumission simulée + état loading
(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");
  const btn = document.getElementById("submit-btn");
  const label = btn.querySelector(".btn__label");

  const validators = {
    name: (v) => v.trim().length >= 2 || "Merci d’indiquer votre nom.",
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Adresse email invalide.",
    phone: (v) =>
      v === "" || /^[0-9 +().-]{8,}$/.test(v) || "Téléphone invalide.",
  };

  function validateField(el) {
    const validator = validators[el.name];
    if (!validator) return true;
    const result = validator(el.value);
    const errEl = document.getElementById(`${el.id}-error`);
    const ok = result === true;
    el.setAttribute("aria-invalid", String(!ok));
    if (errEl) errEl.textContent = ok ? "" : result;
    return ok;
  }

  form.querySelectorAll("input, textarea").forEach((el) => {
    if (validators[el.name]) {
      el.addEventListener("blur", () => validateField(el));
      el.addEventListener("input", () => {
        if (el.getAttribute("aria-invalid") === "true") validateField(el);
      });
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Honeypot
    const hp = form.querySelector("#website");
    if (hp && hp.value) return;

    const required = [...form.querySelectorAll("input[required]")];
    const allValid = required.every(validateField);

    if (!allValid) {
      status.textContent = "Merci de corriger les champs en rouge.";
      status.className = "form__status form__status--error";
      return;
    }

    btn.disabled = true;
    btn.classList.add("is-loading");
    label.textContent = "Envoi en cours…";
    status.textContent = "";
    status.className = "form__status";

    try {
      // ⚠️ Remplacer par Formspree / Netlify Forms / endpoint réel
      await new Promise((r) => setTimeout(r, 900));
      form.reset();
      status.textContent =
        "✓ Merci ! Votre message a bien été envoyé. Mégane vous recontactera sous 24 à 48 h ouvrées.";
      status.className = "form__status form__status--success";
    } catch (err) {
      status.innerHTML =
        'Une erreur est survenue. Contactez-nous à <a href="mailto:msgocontact@gmail.com">msgocontact@gmail.com</a>.';
      status.className = "form__status form__status--error";
    } finally {
      btn.disabled = false;
      btn.classList.remove("is-loading");
      label.textContent = "Envoyer ma demande";
    }
  });
})();
