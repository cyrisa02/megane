// Bannière cookies — visible immédiatement (délai court pour ne pas bloquer le rendu)
(function () {
  const KEY = "msgo_cookie_consent_v1";
  const banner = document.getElementById("cookie-banner");
  if (!banner) return;

  function loadAnalytics() {
    // Charger ici Google Analytics / Plausible / Matomo
    console.info("[cookies] Consentement accepté — analytics autorisé.");
  }

  const stored = localStorage.getItem(KEY);

  if (!stored) {
    // Affiche la bannière dès le chargement (léger délai pour laisser respirer le rendu)
    setTimeout(() => {
      banner.hidden = false;
    }, 800);

    banner.querySelectorAll("[data-cookie]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const choice = btn.dataset.cookie;
        localStorage.setItem(KEY, choice);
        banner.style.animation = "cookieIn .2s reverse forwards";
        setTimeout(() => {
          banner.hidden = true;
        }, 200);
        if (choice === "accept") loadAnalytics();
      });
    });
  } else if (stored === "accept") {
    loadAnalytics();
  }
})();
