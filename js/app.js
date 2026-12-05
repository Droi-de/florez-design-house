/* ============ EDITA AQUÍ ============ */
const CONFIG = {
  name: "Dormitorio principal",
  tagline: "Un cuarto para descansar, trabajar y desconectar.",
  headline: "Descanso y trabajo en un solo espacio",
  desc: "Acabados cálidos en madera de roble y acentos en verde oliva, diseñados con iluminación regulable para alternar entre un ambiente productivo de día y una atmósfera acogedora de noche.",
  stats: [
    { v: "28 m²", l: "Área" },
    { v: "King", l: "Cama" },
    { v: "2", l: "Ventiladores de techo" },
    { v: "1", l: "Zona de escritorio" }
  ],
  // yaw / pitch: hacia dónde mira el visor 360° al elegir la zona (en grados)
  zones: [
    { id: "cama",       name: "Zona de descanso", img: "assets/dormitorio/zona-cama.webp",       yaw: 0,  pitch: 0 },
    { id: "escritorio", name: "Escritorio",       img: "assets/dormitorio/zona-escritorio.webp", yaw: 90, pitch: 0 }
  ],
  // Vistas de la portada: cada una con su render de día y de noche (misma cámara)
  views: [
    { name: "Escritorio", dia: "assets/dormitorio/cuarto-dia.webp", noche: "assets/dormitorio/cuarto-noche.webp" },
    { name: "Cama",       dia: "assets/dormitorio/cama-dia.webp",   noche: "assets/dormitorio/cama-noche.webp" }
  ],
  pano: { dia: "assets/dormitorio/pano-dia.webp", noche: "assets/dormitorio/pano-noche.webp" },
  gallery: [
    "assets/dormitorio/cuarto-dia.webp",
    "assets/dormitorio/cuarto-noche.webp",
    "assets/dormitorio/cama-dia.webp",
    "assets/dormitorio/cama-noche.webp",
    "assets/dormitorio/zona-cama.webp",
    "assets/dormitorio/zona-escritorio.webp"
  ]
};
/* ==================================== */

const $ = s => document.querySelector(s);
const C = CONFIG;
const STUDIO = window.STUDIO || {};
const SITE = window.SITE || {};

// Textos iniciales
document.title = `${C.name} · ${STUDIO.name}`;
$("#name").textContent = C.name;
$("#tagline").textContent = C.tagline;
$("#headline").textContent = C.headline;
$("#desc").textContent = C.desc;

if (SITE.setup) SITE.setup(STUDIO);

// Control centralizado de transición Día / Noche en portada
const todInput = $("#tod");
const imgDay = $("#imgDay");
const imgNight = $("#imgNight");
const preloaded = new Set([C.views[0].dia, C.views[0].noche]);

function preloadImage(src) {
  if (!src || preloaded.has(src)) return;
  preloaded.add(src);
  const img = new Image();
  img.src = src;
}

function setTod(val) {
  const clamped = Math.max(0, Math.min(100, Number(val) || 0));
  todInput.value = clamped;
  imgNight.style.opacity = clamped / 100;
}

todInput.addEventListener("input", e => setTod(e.target.value));

// Vistas de la portada con precarga diferida
function setView(i) {
  const v = C.views[i];
  if (!v) return;
  imgDay.src = v.dia;
  imgNight.src = v.noche;
  imgDay.alt = `${v.name} de día`;
  imgNight.alt = `${v.name} de noche`;
  setTod(todInput.value);

  document.querySelectorAll("[data-view]").forEach(b => {
    b.setAttribute("aria-pressed", +b.dataset.view === i);
  });
}

$("#views").innerHTML = C.views.map((v, i) =>
  `<button class="tab" type="button" data-view="${i}" aria-pressed="${i === 0}">${v.name}</button>`
).join("");

$("#views").addEventListener("click", e => {
  const b = e.target.closest("[data-view]");
  if (b) setView(+b.dataset.view);
});

// Precargar vistas secundarias al pasar el cursor o tras carga inicial inactiva
window.addEventListener("load", () => {
  const schedule = window.requestIdleCallback || (cb => setTimeout(cb, 1200));
  schedule(() => {
    C.views.slice(1).forEach(v => {
      preloadImage(v.dia);
      preloadImage(v.noche);
    });
  });
});

// Estadísticas y tarjetas de zonas (arriba del visor, no dentro de la pantalla 360°)
$("#stats").innerHTML = C.stats.map(s =>
  `<div class="glass stat"><b>${s.v}</b><span>${s.l}</span></div>`
).join("");

$("#cards").innerHTML = C.zones.map(z =>
  `<button class="card" type="button" data-card="${z.id}">
    <img src="${z.img}" alt="${z.name}" loading="lazy" decoding="async">
    <span>${z.name}</span>
  </button>`
).join("");

// Galería ampliable de la ficha del dormitorio
if (SITE.setupGallery) {
  SITE.setupGallery("#projectGallery", C.gallery, C.name);
}

// Visor 360° con estado simple
const panoStatus = $("#panoStatus");
let viewer = null;
let mode = "dia";

if (window.pannellum) {
  panoStatus.hidden = false;
  viewer = pannellum.viewer("pano", {
    default: {
      firstScene: "dia",
      autoLoad: true,
      hfov: 100,
      autoRotate: -2,
      showFullscreenCtrl: true,
      showZoomCtrl: true
    },
    scenes: {
      dia:   { type: "equirectangular", panorama: C.pano.dia },
      noche: { type: "equirectangular", panorama: C.pano.noche }
    }
  });

  viewer.on("load", () => {
    panoStatus.hidden = true;
    mode = viewer.getScene() || mode;
    document.querySelectorAll("[data-mode]").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.mode === mode);
    });
  });

  viewer.on("error", () => {
    panoStatus.textContent = "No se pudo cargar la imagen panorámica.";
    panoStatus.hidden = false;
  });
} else {
  panoStatus.textContent = "No se pudo cargar el visor 360°. Intenta con otro navegador.";
  panoStatus.hidden = false;
}

function setMode(m) {
  if (!viewer || mode === m) return;
  mode = m;
  panoStatus.textContent = `Cambiando a vista de ${m}...`;
  panoStatus.hidden = false;
  // Cargar la escena con transición suave (1.5 segundos)
  viewer.loadScene(m, viewer.getPitch(), viewer.getYaw(), viewer.getHfov(), 1.5);
  document.querySelectorAll("[data-mode]").forEach(b => {
    b.setAttribute("aria-pressed", b.dataset.mode === m);
  });
}

document.querySelectorAll("[data-mode]").forEach(b => {
  b.addEventListener("click", () => setMode(b.dataset.mode));
});

// Navegación por zonas desde las tarjetas (fuera de la pantalla del visor)
function lookAt(id, scroll = false) {
  const z = C.zones.find(x => x.id === id);
  if (!z) return;

  if (viewer) {
    if (typeof viewer.stopAutoRotate === "function") viewer.stopAutoRotate();
    viewer.lookAt(z.pitch, z.yaw, 100, 800);
  }

  if (scroll) {
    $("#recorrido").scrollIntoView({ behavior: "smooth" });
  }
}

$("#cards").addEventListener("click", e => {
  const b = e.target.closest("[data-card]");
  if (b) lookAt(b.dataset.card, true);
});
