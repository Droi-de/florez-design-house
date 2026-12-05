/* Página principal: portada, proyectos, servicios y estudio. */
const STUDIO = window.STUDIO || {};
const PROJECTS = window.PROJECTS || [];
const SITE = window.SITE;
const $ = SITE.$;
const esc = SITE.esc;

SITE.setup(STUDIO);
document.title = `${STUDIO.name} · Diseño de interiores`;

const home = STUDIO.home || {};
$("#homeEyebrow").textContent = home.eyebrow || "";
$("#homeHeadline").textContent = home.headline || "";
$("#homeLead").textContent = home.lead || "";
$("#projectsTitle").textContent = home.projectsTitle || "Proyectos";
$("#projectsLead").textContent = home.projectsLead || "";
$("#servicesTitle").textContent = home.servicesTitle || "Servicios";
$("#servicesLead").textContent = home.servicesLead || "";
$("#aboutEyebrow").textContent = home.aboutEyebrow || "Sobre mí";
$("#aboutTitle").textContent = home.aboutTitle || "";
$("#aboutQuote").textContent = home.quote ? `“${home.quote}”` : "";
$("#aboutQuoteAuthor").textContent = home.quoteAuthor || "";

const aboutText = Array.isArray(home.aboutText) ? home.aboutText : [home.aboutText].filter(Boolean);
$("#aboutText").innerHTML = aboutText.map(p => `<p>${esc(p)}</p>`).join("");

// Servicios: cada CTA abre WhatsApp con el servicio en el mensaje.
const channels = SITE.contactChannels(STUDIO.contact);
const whatsapp = channels.find(c => c.label === "WhatsApp");

function serviceHref(name) {
  if (!whatsapp) return "#contacto";
  try {
    const url = new URL(whatsapp.href);
    url.searchParams.set("text", `Hola, me interesa el servicio de ${name}.`);
    return url.href;
  } catch {
    return whatsapp.href;
  }
}

$("#serviceGrid").innerHTML = (home.services || []).map((service, index) => {
  const href = serviceHref(service.title);
  const external = whatsapp ? ' target="_blank" rel="noopener"' : "";
  return `<article class="service-card glass">
    <span class="service-num">0${index + 1}</span>
    <h3>${esc(service.title)}</h3>
    <p class="service-intro">${esc(service.intro || "")}</p>
    <ul class="service-list">
      ${(service.items || []).map(item => `<li>${esc(item)}</li>`).join("")}
    </ul>
    <a class="service-cta" href="${esc(href)}"${external}>Quiero este servicio <span aria-hidden="true">→</span></a>
  </article>`;
}).join("");

const featured = PROJECTS.find(p => p.featured && p.status === "published");
const featuredLink = $("#featuredLink");
if (featured) {
  const heroImg = $("#homeHeroImg");
  if (heroImg) {
    heroImg.src = featured.cover;
    heroImg.alt = `${featured.name} de día`;
  }
  if (featuredLink) {
    featuredLink.href = featured.href;
    const featuredName = $("#featuredName");
    if (featuredName) featuredName.textContent = featured.name;
    featuredLink.hidden = false;
  }
} else if (featuredLink) {
  featuredLink.hidden = true;
}

function projectCard(project, index) {
  if (project.status === "coming-soon") {
    return `<div class="project-card is-placeholder" aria-label="Nuevo espacio en preparación">
      <div class="project-placeholder">
        <span class="project-plus" aria-hidden="true">+</span>
        <span class="project-status">Próximamente</span>
        <p>${esc(project.summary || "Nuevo proyecto en preparación.")}</p>
      </div>
    </div>`;
  }

  return `<a class="project-card" href="${esc(project.href)}">
    <img src="${esc(project.cover)}" alt="${esc(project.name)}" loading="${index === 0 ? "eager" : "lazy"}" decoding="async">
    ${project.featured ? '<span class="project-badge">Destacado</span>' : ""}
    <span class="project-overlay">
      <span class="project-category">${esc(project.category || "")}</span>
      <h3>${esc(project.name)}</h3>
      <span class="project-arrow" aria-hidden="true">→</span>
    </span>
  </a>`;
}

const grid = $("#projectGrid");
if (grid) {
  grid.innerHTML = PROJECTS.length
    ? PROJECTS.map(projectCard).join("")
    : `<div class="project-card is-placeholder">
        <div class="project-placeholder">
          <span class="project-status">Próximamente</span>
          <p>Los primeros proyectos están en camino.</p>
        </div>
      </div>`;
}
