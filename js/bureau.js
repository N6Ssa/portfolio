const site = document.querySelector(".bureau-site");

if ("IntersectionObserver" in window &&
    matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  site.classList.add("is-waiting");
  const observer = new IntersectionObserver(([entry]) => {
    site.classList.toggle("is-waiting", entry.intersectionRatio < 0.9);
  }, { threshold: 0.9 });
  observer.observe(site);
}
