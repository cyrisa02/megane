// Masque le bandeau MVP au premier scroll significatif
(function () {
  const banner = document.getElementById("mvp-banner");
  if (!banner) return;

  let lastY = window.scrollY;
  let hidden = false;

  window.addEventListener(
    "scroll",
    () => {
      if (hidden) return;
      if (Math.abs(window.scrollY - lastY) > 40 && window.scrollY > 60) {
        banner.classList.add("is-hidden");
        banner.setAttribute("aria-hidden", "true");
        hidden = true;
      }
      lastY = window.scrollY;
    },
    { passive: true },
  );
})();
