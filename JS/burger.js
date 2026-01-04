(() => {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector("#primary-nav");
  if (!burger || !nav) return;

  const setOpen = (isOpen) => {
    nav.classList.toggle("is-open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Luk menu" : "Åbn menu");
  };

  burger.addEventListener("click", () => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  nav.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    setOpen(false);
  });

  document.addEventListener("click", (e) => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    if (!isOpen) return;
    const clickedInside = nav.contains(e.target) || burger.contains(e.target);
    if (!clickedInside) setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    if (!isOpen) return;
    if (e.key === "Escape") setOpen(false);
  });
})();
