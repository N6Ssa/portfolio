import { works } from "./data.js";

const project = works.find(work => work.slug === "bukmi");
const viewer = document.querySelector(".project-viewer");
const frame = document.createElement("iframe");
frame.className = "project-viewer__frame";
frame.title = "Букми — интерактивная презентация";
frame.referrerPolicy = "strict-origin-when-cross-origin";
frame.src = project.sourceUrl.split("#")[0];

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const entrance = document.querySelector(".project-entrance");
const awaitPaint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
const minimum = new Promise(resolve => setTimeout(resolve, reduced ? 0 : 2200));
const loaded = new Promise(resolve => frame.addEventListener("load", resolve, {once:true}));
Promise.all([minimum, loaded]).then(() => {
  document.body.classList.add("content-ready");
  awaitPaint().then(() => entrance.classList.add("is-complete"));
  setTimeout(() => entrance.remove(), 1000);
});
// Keep the cover available if the presentation takes longer to load.
setTimeout(() => { document.body.classList.add("content-ready"); entrance.classList.add("is-complete"); setTimeout(() => entrance.remove(), 1000); }, 8000);
frame.addEventListener("load", () => {
  frame.classList.add("is-loaded");
}, { once: true });
viewer.append(frame);

window.addEventListener("pageswap", ({ viewTransition }) => {
  viewTransition?.skipTransition();
});
