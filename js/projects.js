/* ============ PROYECTOS / ESPACIOS ============ */
/* Para publicar un espacio nuevo:
   1. Copia sus imágenes a assets/proyectos/.
   2. Si es un proyecto sencillo, usa proyecto.html?id=TU-ID y agrega el objeto aquí.
   3. Para un proyecto con recorrido 360°, duplica proyecto-dormitorio.html. */
window.PROJECTS = [
  {
    id: "dormitorio-principal",
    name: "Dormitorio principal",
    category: "Residencial · 2026",
    type: "Residencial",
    year: "2026",
    cover: "assets/dormitorio/cuarto-dia.webp",
    href: "proyecto-dormitorio.html",
    gallery: [
      "assets/dormitorio/cuarto-dia.webp",
      "assets/dormitorio/cuarto-noche.webp",
      "assets/dormitorio/cama-dia.webp",
      "assets/dormitorio/cama-noche.webp",
      "assets/dormitorio/zona-cama.webp",
      "assets/dormitorio/zona-escritorio.webp"
    ],
    status: "published",
    featured: true
  },
  {
    id: "ulite",
    name: "U-lite cafetería",
    category: "Comercial · 2025",
    type: "Comercial",
    year: "2025",
    cover: "assets/proyectos/proyecto-ulite.webp",
    href: "proyecto.html?id=ulite",
    gallery: [], // agrega aquí las fotos: ["assets/proyectos/ulite-1.webp", ...]
    status: "published"
  },
  {
    id: "momo",
    name: "Momo",
    category: "Institucional · 2024",
    type: "Institucional",
    year: "2024",
    cover: "assets/proyectos/proyecto-momo.webp",
    href: "proyecto.html?id=momo",
    gallery: [], // agrega aquí las fotos: ["assets/proyectos/momo-1.webp", ...]
    status: "published"
  },
  {
    id: "habju",
    name: "HAB JU",
    category: "Diseño residencial · 2025",
    type: "Residencial",
    year: "2025",
    cover: "assets/proyectos/proyecto-habju.webp",
    href: "proyecto.html?id=habju",
    gallery: [], // agrega aquí las fotos: ["assets/proyectos/habju-1.webp", ...]
    status: "published"
  },
  { id: "espacio-05", status: "coming-soon", summary: "Nuevo proyecto en preparación." },
  { id: "espacio-06", status: "coming-soon", summary: "Nuevo proyecto en preparación." }
];
