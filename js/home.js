import { ui, site, works } from "./data.js";
import {
  renderHeroNav,
  renderFooter,
  initCommon,
} from "./components.js";
import { initHeroBadges } from "./hero-badges.js";

function renderHome() {
  document.title = site.title;

  document.body.innerHTML = `
    <div class="page">
      <main>
        <section class="hero-screen" id="home">
          ${renderHeroNav()}

          <div class="hero-body">
            <div class="hero-badge-field hero-badge-field--back" id="hero-badge-field-back" aria-hidden="true"></div>
            <div class="hero-block fade-in">
              <div class="hero__name">
                <h1 class="hero__title-row" id="hero-title-row">
                  <span class="hero__title-word">NIKA</span>
                  <span class="hero__title-word">SABLINA</span>
                </h1>
                <div class="hero__caption-row">
                  <p class="hero__caption hero__caption--left">
                    ${ui.hero.captionLeft}
                  </p>
                  <p class="hero__caption hero__caption--right">
                    ${ui.hero.captionRight}
                  </p>
                </div>
              </div>
            </div>
            <div class="hero-badge-field hero-badge-field--front" id="hero-badge-field-front" aria-hidden="true"></div>
          </div>
        </section>

        <section class="works" id="works" aria-labelledby="works-title">
          <h2 class="works__title fade-in" id="works-title">Проекты</h2>
          <div class="works__grid">
            ${works.map(work => `
              <article class="work fade-in">
                <a class="work-card" href="${work.url}" aria-label="${work.title} — смотреть проект">
                  <div class="work-card__media">
                    <img class="work-card__image" src="${work.cover}" alt="${work.alt}" width="1600" height="1000" loading="lazy" />
                  </div>
                  <div class="work-card__details">
                    <h3 class="work-card__title">${work.title}</h3>
                    <p class="work-card__category">${work.category}</p>
                  </div>
                </a>
              </article>
            `).join("")}
          </div>
        </section>
      </main>
      ${renderFooter()}
    </div>
  `;

  initCommon();
  initHeroBadges();
  fitHeroTitle();


}

/** Масштабирует NIKA SABLINA на всю ширину экрана */
function fitHeroTitle() {
  const row = document.getElementById("hero-title-row");
  const block = row?.closest(".hero-block");
  if (!row || !block) return;

  const fit = () => {
    const container = row.parentElement;
    if (!container) return;

    const available = container.clientWidth;
    const words = row.querySelectorAll(".hero__title-word");
    if (!words.length) return;

    let lo = 16;
    let hi = available;

    while (hi - lo > 0.5) {
      const mid = (lo + hi) / 2;
      row.style.fontSize = `${mid}px`;

      const gap =
        parseFloat(getComputedStyle(row).columnGap || getComputedStyle(row).gap) || 0;

      let total = gap * Math.max(words.length - 1, 0);
      words.forEach((word) => {
        total += word.offsetWidth;
      });

      if (total <= available - 4) lo = mid;
      else hi = mid;
    }

    row.style.fontSize = `${lo}px`;
    window.dispatchEvent(new CustomEvent("hero-title-fit"));
  };

  fit();

  if (document.fonts?.ready) {
    document.fonts.ready.then(fit);
  }

  const container = row.parentElement;
  if (container && "ResizeObserver" in window) {
    const observer = new ResizeObserver(fit);
    observer.observe(container);
  } else {
    window.addEventListener("resize", fit);
  }

  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", fit);
  }
}

renderHome();

const card = document.querySelector(".work-card");
let openingCover;
card?.addEventListener("click", async event => {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  event.preventDefault();
  if (openingCover) return;

  const cover = openingCover = new Image();
  cover.src = card.querySelector("img").src;
  cover.className = "opening-cover";
  cover.alt = "";
  document.body.append(cover);
  try {
    await cover.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 480, easing: "ease-in-out", fill: "both"
    }).finished;
  } finally {
    if (cover.isConnected) location.assign(card.href);
  }
});

window.addEventListener("pageshow", event => {
  if (!event.persisted) return;
  openingCover?.remove();
  openingCover = null;
});
