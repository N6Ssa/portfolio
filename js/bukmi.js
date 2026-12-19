import { works } from "./data.js";

const project = works.find(work => work.slug === "bukmi");
const frame = document.createElement("iframe");
frame.className = "project-viewer__frame";
frame.title = "Букми — интерактивная презентация";
frame.referrerPolicy = "strict-origin-when-cross-origin";
frame.src = project.sourceUrl.split("#")[0];
frame.addEventListener("load", () => frame.classList.add("is-loaded"), { once: true });
document.querySelector(".project-viewer").append(frame);
