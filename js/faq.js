// Accordéon FAQ : un seul élément ouvert à la fois
(function () {
  const items = document.querySelectorAll(".faq");
  if (!items.length) return;

  items.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        items.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });
})();
