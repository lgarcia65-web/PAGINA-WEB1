/* =========================================================
   KAMILA CREACIÓN DIGITAL — INTERACTIVIDAD Y PORTAFOLIO
   ========================================================= */

const AUTO_EXTENSIONS = ["webp", "jpg", "jpeg", "png", "JPG", "JPEG", "PNG", "WEBP"];

const portfolioItems = [
  {
    id: 1,
    category: "producto",
    categoryLabel: "Fotografía de Producto",
    title: "Miel Artesanal & Desayuno Editorial",
    description: "Composición gastronómica con iluminación natural, rodaja de naranja y texturas cálidas para destacar la pureza artesanal del producto.",
    image: "assets/6 (1).webp",
    vertical: false
  },
  {
    id: 2,
    category: "producto",
    categoryLabel: "Fotografía de Producto",
    title: "Frasco de Miel con Panal — Iluminación Cálida",
    description: "Toma frontal de producto con contraste cromático cálido pensada para campañas digitales y catálogo de marca.",
    image: "assets/4 (1).webp",
    vertical: false
  },
  {
    id: 3,
    category: "producto",
    categoryLabel: "Fotografía de Producto",
    title: "Miel Pura — Composición de Catálogo",
    description: "Encuadre limpio con elementos orgánicos de madera para redes sociales y tiendas en línea.",
    image: "assets/3 (1).webp",
    vertical: false
  },
  {
    id: 4,
    category: "producto",
    categoryLabel: "Fotografía de Producto",
    title: "Jabones Artesanales de Carbón Activado",
    description: "Fotografía de cuidado personal con estética artesanal, textura mineral y empaque handmade.",
    image: "assets/IMG_0959 (2).webp",
    vertical: false
  },
  {
    id: 5,
    category: "producto",
    categoryLabel: "Fotografía de Producto",
    title: "Jabón Natural con Piedras y Espigas",
    description: "Dirección de arte orgánica sobre superficies naturales para marcas de cosmética botánica.",
    image: "assets/IMG_0977 (2).webp",
    vertical: false
  },
  {
    id: 6,
    category: "producto",
    categoryLabel: "Fotografía de Producto",
    title: "Jabones Exfoliantes con Aloe y Romero",
    description: "Composición botánica fresca resaltando ingredientes naturales y acabados artesanales.",
    image: "assets/IMG_0999 (2).webp",
    vertical: false
  },
  {
    id: 7,
    category: "retratos",
    categoryLabel: "Retratos & Editorial",
    title: "Sesión Editorial Monocromo — Pose Urbana",
    description: "Retrato en blanco y negro orientado en formato vertical con contraste dramático y estética urbana.",
    image: "assets/Code_Generated_Image (1).webp",
    vertical: true
  },
  {
    id: 8,
    category: "retratos",
    categoryLabel: "Retratos & Editorial",
    title: "Sesión Editorial Monocromo — Sonrisa Natural",
    description: "Retrato vertical en escala de grises capturando espontaneidad, cercanía y luz suave.",
    image: "assets/Code_Generated_Image (2).webp",
    vertical: true
  },
  {
    id: 9,
    category: "retratos",
    categoryLabel: "Retratos & Editorial",
    title: "Sesión Editorial Monocromo — Mirada Editorial",
    description: "Retrato artístico monocromático con dirección de pose y composición limpia.",
    image: "assets/Code_Generated_Image.webp",
    vertical: true
  },
  {
    id: 10,
    category: "diseno",
    categoryLabel: "Diseño & Afiche",
    title: "Póster Cinematográfico — Edición Acción",
    description: "Fotomontaje multicapa en tonos carmesí y negro con tipografía de impacto visual.",
    image: "assets/image - copia.webp",
    vertical: true
  },
  {
    id: 11,
    category: "diseno",
    categoryLabel: "Diseño & Afiche",
    title: "Afiche Editorial — Secretos en el Espejo",
    description: "Composición gráfica de inspiración clásica y narrativa editorial.",
    image: "assets/Lady Whistledown_ Secretos en el Espejo.webp",
    vertical: true
  },
  {
    id: 12,
    category: "diseno",
    categoryLabel: "Diseño & Afiche",
    title: "Afiche Promocional — Noche Espectral",
    description: "Pieza promocional de alto contraste atmosférico diseñada para eventos y redes.",
    image: "assets/Halloween espectral bajo la luna.webp",
    vertical: true
  }
];

function enableAutoImageExtension(imgEl) {
  const initialSrc = imgEl.getAttribute("src") || "";
  if (!initialSrc || initialSrc.startsWith("data:")) return;

  const dotIndex = initialSrc.lastIndexOf(".");
  const basePath = dotIndex !== -1 ? initialSrc.slice(0, dotIndex) : initialSrc;
  const initialExt = dotIndex !== -1 ? initialSrc.slice(dotIndex + 1) : "";
  const candidates = AUTO_EXTENSIONS.filter((ext) => ext !== initialExt);
  let attempt = 0;

  imgEl.addEventListener("error", function () {
    if (attempt < candidates.length) {
      this.src = `${basePath}.${candidates[attempt++]}`;
    }
  });
}

// 1. Generar cielo de destellos y estrellas de 4 puntas
function initStarfield() {
  const container = document.getElementById("starfield");
  if (!container) return;

  const starPositions = [
    { x: 8, y: 14, size: 22, dur: 3.6 },
    { x: 24, y: 8, size: 14, dur: 4.8 },
    { x: 47, y: 16, size: 20, dur: 4.1 },
    { x: 76, y: 11, size: 26, dur: 3.4 },
    { x: 92, y: 22, size: 16, dur: 5.2 },
    { x: 14, y: 42, size: 18, dur: 4.4 },
    { x: 63, y: 38, size: 22, dur: 3.9 },
    { x: 86, y: 54, size: 24, dur: 4.6 },
    { x: 19, y: 74, size: 20, dur: 3.7 },
    { x: 54, y: 82, size: 18, dur: 4.9 },
    { x: 89, y: 86, size: 22, dur: 4.0 }
  ];

  starPositions.forEach((s) => {
    const el = document.createElement("div");
    el.className = "sparkle-star";
    el.style.left = `${s.x}%`;
    el.style.top = `${s.y}%`;
    el.style.width = `${s.size}px`;
    el.style.height = `${s.size}px`;
    el.style.setProperty("--dur", `${s.dur}s`);
    el.innerHTML = `<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M50 2 L60 40 L98 50 L60 60 L50 98 L40 60 L2 50 L40 40 Z" fill="#FFE6F2"/></svg>`;
    container.appendChild(el);
  });

  for (let i = 0; i < 24; i++) {
    const dot = document.createElement("div");
    dot.className = "sparkle-dot";
    const size = 4 + (i % 4) * 2;
    dot.style.left = `${(i * 37 + 11) % 98}%`;
    dot.style.top = `${(i * 53 + 7) % 96}%`;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.setProperty("--dur", `${3 + (i % 4)}s`);
    container.appendChild(dot);
  }
}

// 2. Renderizar tarjetas del portafolio
let activeFilter = "all";

function renderPortfolio() {
  const grid = document.getElementById("portfolioGrid");
  if (!grid) return;

  const filtered = activeFilter === "all"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === activeFilter);

  grid.innerHTML = filtered
    .map(
      (item) => `
      <article class="work-card" data-id="${item.id}">
        <div class="work-thumb ${item.vertical ? "vertical-frame" : ""}">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
        </div>
        <div class="work-body">
          <span class="work-tag">${item.categoryLabel}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".work-card").forEach((card) => {
    const id = Number(card.getAttribute("data-id"));
    const item = portfolioItems.find((entry) => entry.id === id);
    const imgEl = card.querySelector("img");

    if (imgEl && item) {
      enableAutoImageExtension(imgEl);
      imgEl.addEventListener("load", function () {
        if (!this.src.startsWith("data:")) {
          item.image = this.getAttribute("src");
        }
      });
    }

    card.addEventListener("click", () => {
      if (item) openLightbox(item, imgEl ? imgEl.src : item.image);
    });
  });
}

// 3. Filtros
function initFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter") || "all";
      renderPortfolio();
    });
  });
}

// 4. Lightbox
function openLightbox(item, resolvedSrc) {
  const modal = document.getElementById("lightboxModal");
  const img = document.getElementById("lightboxImg");
  const cat = document.getElementById("lightboxCat");
  const title = document.getElementById("lightboxTitle");
  const desc = document.getElementById("lightboxDesc");

  if (!modal || !img) return;
  img.src = resolvedSrc || item.image;
  img.alt = item.title;
  cat.textContent = item.categoryLabel;
  title.textContent = item.title;
  desc.textContent = item.description;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  const modal = document.getElementById("lightboxModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

// 5. Carga interactiva de fotos locales en el navegador
function initLocalUploads() {
  const portfolioInput = document.getElementById("uploadPortfolioInput");
  if (portfolioInput) {
    portfolioInput.addEventListener("change", (event) => {
      const files = Array.from(event.target.files || []);
      files.forEach((file, idx) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          portfolioItems.unshift({
            id: Date.now() + idx,
            category: activeFilter === "all" ? "producto" : activeFilter,
            categoryLabel: "Nueva Pieza Cargada",
            title: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
            description: "Fotografía original incorporada directamente al portafolio de Kamila Creación Digital.",
            image: e.target.result,
            vertical: false
          });
          renderPortfolio();
        };
        reader.readAsDataURL(file);
      });
    });
  }

  const aboutInput = document.getElementById("aboutPhotoInput");
  const aboutImg = document.getElementById("aboutPhoto");
  if (aboutInput && aboutImg) {
    aboutInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        aboutImg.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }
}

// 6. Menú móvil
function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initStarfield();
  renderPortfolio();
  initFilters();
  initLocalUploads();
  initMobileNav();

  document.querySelectorAll("img").forEach((imgEl) => {
    if (!imgEl.closest("#portfolioGrid")) {
      enableAutoImageExtension(imgEl);
    }
  });

  const closeBtn = document.getElementById("lightboxClose");
  const modal = document.getElementById("lightboxModal");
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
});