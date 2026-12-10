// Affiche la barre CTA sticky mobile quand le Hero n'est plus visible
(function () {
  const sticky = document.querySelector(".cta-sticky");
  const hero = document.querySelector(".hero");
  if (!sticky || !hero) return;

  if (!("IntersectionObserver" in window)) {
    sticky.classList.add("is-visible");
    return;
  }

  const io = new IntersectionObserver(
    ([entry]) => {
      sticky.classList.toggle("is-visible", !entry.isIntersecting);
    },
    { threshold: 0 },
  );

  io.observe(hero);
})();
