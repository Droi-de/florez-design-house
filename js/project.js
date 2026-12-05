/* Página de detalle para proyectos sin recorrido 360°. */
const STUDIO = window.STUDIO || {};
const PROJECTS = window.PROJECTS || [];
const SITE = window.SITE;
const $ = SITE.$;

SITE.setup(STUDIO);
const metaStudio = $("#metaStudio");
if (metaStudio) metaStudio.textContent = STUDIO.name || "";

function introFor(project) {
  const type = String(project.type || "").toLowerCase();
  if (type.includes("comercial")) {
    return "Un espacio comercial donde la imagen, la circulación y la experiencia de quien lo visita trabajan juntas.";
  }
  if (type.includes("institucional")) {
    return "Un proyecto institucional pensado para recibir, acompañar y funcionar con claridad en el día a día.";
  }
  if (type.includes("residencial")) {
    return "Un espacio residencial pensado desde la calidez, la luz y la forma de vivir de quienes lo habitan.";
  }
  return "Un proyecto de diseño interior hecho a la medida del espacio y de quienes lo viven.";
}

const id = new URLSearchParams(location.search).get("id");
const project = PROJECTS.find(p => p.id === id && p.status === "published");

if (!project) {
  document.title = `Proyecto no encontrado · ${STUDIO.name}`;
  $("#projectCover").hidden = true;
  $("#projectCategory").textContent = "Portafolio";
  $("#projectTitle").textContent = "Proyecto no encontrado";
  $("#projectNote").textContent = "El enlace puede estar incompleto o el proyecto aún no está publicado.";
  $("#crumbCurrent").textContent = "Proyecto";
  $("#projectHeading").textContent = "No encontramos este proyecto";
  $("#projectIntro").textContent = "Vuelve al portafolio para ver los proyectos disponibles.";
  $("#metaType").textContent = "—";
  $("#metaYear").textContent = "—";
  if (SITE.setupGallery) SITE.setupGallery("#projectGallery", [], "Proyecto");
} else {
  document.title = `${project.name} · ${STUDIO.name}`;
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.content = `${project.name} — proyecto ${String(project.type || "").toLowerCase()} ${project.year || ""} de ${STUDIO.name}.`;
  }

  const cover = $("#projectCover");
  cover.src = project.cover;
  cover.alt = `${project.name}, proyecto ${String(project.type || "").toLowerCase()} ${project.year || ""}`;
  cover.hidden = false;

  $("#projectCategory").textContent = project.category || "";
  $("#projectTitle").textContent = project.name;
  $("#projectNote").textContent = `Proyecto ${String(project.type || "").toLowerCase()} · ${project.year || ""}`;
  $("#crumbCurrent").textContent = project.name;
  $("#projectHeading").textContent = project.name;
  $("#projectIntro").textContent = introFor(project);
  $("#metaType").textContent = project.type || "—";
  $("#metaYear").textContent = project.year || "—";

  const gallery = Array.isArray(project.gallery) && project.gallery.length
    ? project.gallery
    : [project.cover];
  if (SITE.setupGallery) SITE.setupGallery("#projectGallery", gallery, project.name);
}
