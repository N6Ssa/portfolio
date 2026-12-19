import { works, paths, site } from "./data.js";

const project = works.find(work => work.slug === "bukmi");
document.title = `${project.title} — Ника Саблина`;
document.body.classList.add("project-page");
document.body.innerHTML = `
  <header class="project-bar">
    <a class="logo" href="${paths.home}">${site.name}</a>
    <h1 class="project-bar__title">${project.title}</h1>
    <a class="project-bar__back" href="${paths.home}#works">Все проекты</a>
  </header>
  <main class="project-viewer" aria-label="Презентация проекта Букми">
    <iframe class="project-viewer__frame"
      src="${project.sourceUrl.split("#")[0]}"
      title="Букми — интерактивная презентация"
      referrerpolicy="strict-origin-when-cross-origin"></iframe>
  </main>
`;
