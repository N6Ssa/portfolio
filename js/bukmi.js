import { works } from "./data.js";

const project = works.find(work => work.slug === "bukmi");
const frame = document.createElement("iframe");
frame.className = "project-viewer__frame";
frame.title = "Букми — интерактивная презентация";
frame.referrerPolicy = "strict-origin-when-cross-origin";
frame.src = project.sourceUrl.split("#")[0];
const cover = document.querySelector(".opening-cover");
const reveal = () => cover.classList.add("ready");
const fallback = setTimeout(reveal, 1500);
cover.addEventListener("animationend", () => cover.remove(), { once: true });
frame.addEventListener("load", () => {
  frame.classList.add("is-loaded");
  clearTimeout(fallback);
  reveal();
}, { once: true });
document.querySelector(".project-viewer").append(frame);
