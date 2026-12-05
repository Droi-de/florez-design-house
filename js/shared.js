/* Utilidades compartidas por la página principal y las páginas de proyecto. */
(function () {
  const $ = s => document.querySelector(s);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));

  const ICONS = {
    whatsapp: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>`
  };

  function contactChannels(contact) {
    contact = contact || {};
    const digits = String(contact.whatsapp || "").replace(/\D/g, "");
    const message = encodeURIComponent(contact.message || "Hola, me gustaría hablar sobre un proyecto de diseño de interiores.");
    const waHref = digits ? `https://wa.me/${digits}?text=${message}` : "";
    const mailHref = contact.email ? `mailto:${contact.email}?subject=${encodeURIComponent("Proyecto de diseño de interiores")}` : "";
    const igUser = String(contact.instagram || "").replace(/^@/, "").trim();
    const igHref = igUser ? `https://instagram.com/${encodeURIComponent(igUser)}` : "";

    const channels = [];
    if (waHref) channels.push({ href: waHref, label: "WhatsApp", value: contact.whatsappLabel || "Escríbeme", icon: ICONS.whatsapp, external: true });
    if (mailHref) channels.push({ href: mailHref, label: "Correo", value: contact.email, icon: ICONS.mail, external: false });
    if (igHref) channels.push({ href: igHref, label: "Instagram", value: `@${igUser}`, icon: ICONS.instagram, external: true });
    return channels;
  }

  function setupContact(contact) {
    contact = contact || {};
    const channels = contactChannels(contact);

    const actions = $("#contactActions");
    if (actions) {
      actions.innerHTML = channels.length
        ? channels.map(c => `<a class="contact-link" href="${esc(c.href)}"${c.external ? ' target="_blank" rel="noopener"' : ""}><span class="contact-icon">${c.icon}</span><span><strong>${esc(c.label)}</strong><small>${esc(c.value)}</small></span></a>`).join("")
        : `<p class="contact-empty">Añade tus datos de contacto en <code>config.js</code>.</p>`;
    }

    const float = $("#waFloat");
    if (float) {
      if (channels.some(c => c.label === "WhatsApp")) {
        float.href = channels.find(c => c.label === "WhatsApp").href;
        float.hidden = false;
      } else {
        float.hidden = true;
      }
    }

    const text = $("#contactText");
    if (text) text.textContent = contact.text || "";
    const note = $("#contactNote");
    if (note) note.textContent = contact.note || "";
  }

  function setupFooter(studio) {
    studio = studio || {};
    const channels = contactChannels(studio.contact);

    const footLinks = $("#footLinks");
    if (footLinks) {
      footLinks.innerHTML = channels.map(c => `<a href="${esc(c.href)}"${c.external ? ' target="_blank" rel="noopener"' : ""}>${esc(c.label)}</a>`).join("");
    }

    const footBrand = $("#footBrand");
    if (footBrand) footBrand.textContent = studio.name || "";
    const footTagline = $("#footTagline");
    if (footTagline) footTagline.textContent = studio.tagline || "";

    const foot = $("#foot");
    if (foot) foot.textContent = `© ${new Date().getFullYear()} ${studio.name || ""}`;
    const credit = $("#credit");
    if (credit) credit.textContent = studio.footer || "";
  }

  function setupNav() {
    const nav = $(".nav");
    const toggle = $(".nav-toggle");
    const panel = $("#primaryNav");
    if (!nav || !toggle || !panel) return;

    function setOpen(open) {
      nav.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }

    toggle.addEventListener("click", () => {
      setOpen(!nav.classList.contains("nav-open"));
    });

    panel.addEventListener("click", e => {
      if (e.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", e => {
      if (nav.classList.contains("nav-open") && !nav.contains(e.target)) setOpen(false);
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") setOpen(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) setOpen(false);
    });
  }

  function setupGallery(selector, images, name) {
    const grid = $(selector);
    if (!grid) return;

    const list = (images || []).filter(Boolean);
    const section = grid.closest(".gallery-section");
    if (list.length < 2) {
      if (section) section.hidden = true;
      return;
    }
    if (section) section.hidden = false;

    const label = name || "Proyecto";
    grid.innerHTML = list.map((src, i) =>
      `<button class="gallery-item" type="button" data-index="${i}" aria-label="Ampliar imagen ${i + 1} de ${list.length}">
        <img src="${esc(src)}" alt="${esc(label)} — imagen ${i + 1}" loading="lazy" decoding="async">
      </button>`
    ).join("");

    const box = document.createElement("div");
    box.className = "lightbox";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", `Galería de ${label}`);
    box.innerHTML = `
      <button class="lightbox-close" type="button" aria-label="Cerrar galería">×</button>
      <button class="lightbox-nav prev" type="button" aria-label="Imagen anterior">‹</button>
      <img class="lightbox-img" alt="">
      <button class="lightbox-nav next" type="button" aria-label="Imagen siguiente">›</button>
      <p class="lightbox-count" aria-live="polite"></p>`;
    document.body.appendChild(box);

    const img = box.querySelector(".lightbox-img");
    const counter = box.querySelector(".lightbox-count");
    let index = 0;
    let lastFocus = null;
    let touchStartX = 0;
    let touchStartY = 0;
    let touchActive = false;
    let swiped = false;
    let swipeTimer = 0;

    function show(i) {
      index = (i + list.length) % list.length;
      img.src = list[index];
      img.alt = `${label} — imagen ${index + 1}`;
      counter.textContent = `${index + 1} / ${list.length}`;
    }

    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      box.hidden = false;
      document.body.classList.add("lightbox-open");
      box.querySelector(".lightbox-close").focus();
    }

    function close() {
      box.hidden = true;
      document.body.classList.remove("lightbox-open");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    grid.addEventListener("click", e => {
      const item = e.target.closest("[data-index]");
      if (item) open(Number(item.dataset.index));
    });

    box.querySelector(".lightbox-close").addEventListener("click", close);
    box.querySelector(".prev").addEventListener("click", () => show(index - 1));
    box.querySelector(".next").addEventListener("click", () => show(index + 1));

    // Deslizar con el dedo: izquierda = siguiente, derecha = anterior.
    const SWIPE_MIN = 45;
    box.addEventListener("touchstart", e => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchActive = true;
    }, { passive: true });

    box.addEventListener("touchend", e => {
      if (!touchActive) return;
      touchActive = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - touchStartX;
      const dy = t.clientY - touchStartY;
      if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      show(index + (dx < 0 ? 1 : -1));
      // Evita que el mismo gesto se interprete como clic de fondo y cierre.
      swiped = true;
      clearTimeout(swipeTimer);
      swipeTimer = setTimeout(() => { swiped = false; }, 400);
    }, { passive: true });

    box.addEventListener("touchcancel", () => { touchActive = false; }, { passive: true });

    box.addEventListener("click", e => {
      if (swiped) {
        e.preventDefault();
        return;
      }
      if (e.target === box) close();
    });

    document.addEventListener("keydown", e => {
      if (box.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  function setup(studio) {
    studio = studio || {};
    const brand = $("#brand");
    if (brand) brand.textContent = studio.name || "";
    setupNav();
    setupContact(studio.contact);
    setupFooter(studio);
  }

  window.SITE = {
    $, esc, ICONS, contactChannels, setupContact, setupFooter, setupNav, setupGallery, setup
  };
})();
