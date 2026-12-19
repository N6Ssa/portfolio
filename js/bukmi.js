import { works } from "./data.js";

const project = works.find(work => work.slug === "bukmi");
const viewer = document.querySelector(".project-viewer");
const frame = document.createElement("iframe");
frame.className = "project-viewer__frame";
frame.title = "Букми — интерактивная презентация";
frame.referrerPolicy = "strict-origin-when-cross-origin";
frame.src = project.sourceUrl.split("#")[0];

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const entrance = document.createElement("div");
entrance.className = "project-entrance";
entrance.style.setProperty("--entrance-cover", `url("${project.cover}")`);
entrance.setAttribute("aria-hidden", "true");
const colors = ["#ef83a5", "#eebd35", "#7599da", "#ed7056", "#f6d8a4", "#af86ca"];
entrance.innerHTML = `<div class="entrance-letters">${[..."БУКМИ"].map((letter,i)=>`<span style="--i:${i};--dx:${(i-2)*5}vw;--dy:${i%2?-12:12}vh;--turn:${(i-2)*5}deg">${letter}</span>`).join("")}</div>` + colors.map((color,i)=>`<div class="entrance-flower" style="--i:${i};--x:${[8,82,17,76,45,58][i]}%;--y:${[12,18,70,72,8,83][i]}%;--turn:${i*35}deg"><svg viewBox="0 0 120 120"><g fill="${color}">${Array.from({length:7},(_,j)=>`<ellipse cx="60" cy="30" rx="14" ry="28" transform="rotate(${j*360/7} 60 60)"/>`).join("")}</g><circle cx="60" cy="60" r="16" fill="#efc641"/></svg></div>`).join("");
if (!reduced) document.body.append(entrance);
const awaitPaint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
const minimum = new Promise(resolve => setTimeout(resolve, reduced ? 0 : 2200));
const loaded = new Promise(resolve => frame.addEventListener("load", resolve, {once:true}));
Promise.all([minimum, loaded]).then(() => {
  awaitPaint().then(() => entrance.classList.add("is-complete"));
  setTimeout(() => entrance.remove(), 1000);
});
// Keep the cover available if the presentation takes longer to load.
setTimeout(() => { entrance.classList.add("is-complete"); setTimeout(() => entrance.remove(), 1000); }, 8000);
frame.addEventListener("load", () => {
  frame.classList.add("is-loaded");
}, { once: true });
viewer.append(frame);

window.addEventListener("pageswap", ({ viewTransition }) => {
  viewTransition?.skipTransition();
});
