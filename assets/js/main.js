import { PRODUCTS } from "../../data/products.js";

const VANILLA_TILT_CDN =
  "https://cdn.jsdelivr.net/npm/vanilla-tilt@1.8.1/dist/vanilla-tilt.min.js";

let currentFilter = "all";
let currentLang = "en";

function escapeHTML(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getProductCopy(product, lang) {
  return product.translations?.[lang] || product.translations?.en || {};
}

function loadVanillaTilt() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const hasFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (prefersReducedMotion || !hasFinePointer) {
    return Promise.resolve(null);
  }

  if (window.VanillaTilt) {
    return Promise.resolve(window.VanillaTilt);
  }

  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = VANILLA_TILT_CDN;
    script.async = true;
    script.onload = () => resolve(window.VanillaTilt || null);
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });
}

function initTiltElements(selector) {
  loadVanillaTilt().then((VanillaTilt) => {
    if (!VanillaTilt) return;
    const nodes = document.querySelectorAll(selector);
    nodes.forEach((node) => {
      if (node.vanillaTilt) {
        node.vanillaTilt.destroy();
      }
    });
    if (nodes.length > 0) {
      VanillaTilt.init(Array.from(nodes), {
        max: 9,
        speed: 450,
        glare: true,
        "max-glare": 0.16,
        scale: 1.015
      });
    }
  });
}

function renderVaultGrid() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  const vaultItems = PRODUCTS.filter((item) => item.category !== "book");
  const visibleItems =
    currentFilter === "all"
      ? vaultItems
      : vaultItems.filter((item) => item.category === currentFilter);

  if (visibleItems.length === 0) {
    grid.innerHTML = `<p class="empty-state">More tools are on the way—check back soon or drop an email below.</p>`;
    return;
  }

  grid.innerHTML = visibleItems
    .map((item) => {
      const copy = getProductCopy(item, currentLang);
      const badgeClass =
        item.category === "automation" ? "badge-automation" : "badge-ai";
      const externalAttrs = item.external
        ? `target="_blank" rel="noopener noreferrer"`
        : "";

      const thumbMarkup = item.image
        ? `<div class="card-thumb"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(copy.title)}" loading="lazy" /></div>`
        : "";

      return `
        <article class="product-card" data-category="${escapeHTML(item.category)}">
          ${thumbMarkup}
          <div class="card-depth-layer">
            <span class="card-badge ${badgeClass}">${escapeHTML(item.badge)}</span>
            <h3 class="card-title">${escapeHTML(copy.title)}</h3>
            <p class="card-desc">${escapeHTML(copy.description)}</p>
          </div>
          <div class="card-footer card-depth-layer">
            <span class="card-price">${escapeHTML(item.price)}</span>
            <a href="${escapeHTML(item.link)}" class="btn btn-primary btn-sm" ${externalAttrs}>
              ${escapeHTML(copy.cta || "Open")}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  initTiltElements("#products-grid .product-card");
}

function renderBookshelf() {
  const grid = document.getElementById("books-grid");
  if (!grid) return;

  const books = PRODUCTS.filter((item) => item.category === "book");

  grid.innerHTML = books
    .map((book) => {
      const copy = getProductCopy(book, currentLang);
      const accent = escapeHTML(book.accent || "indigo");
      const externalAttrs = book.external
        ? `target="_blank" rel="noopener noreferrer"`
        : "";

      const coverInterior = book.image
        ? `<img src="${escapeHTML(book.image)}" alt="${escapeHTML(copy.title)} book cover" loading="lazy" />`
        : `
          <span class="book-cover-brand">VIBEVAULT EDITION</span>
          <div class="book-cover-titles">
            <span class="book-cover-heading">${escapeHTML(copy.title)}</span>
            ${
              copy.subtitle
                ? `<span class="book-cover-sub">${escapeHTML(copy.subtitle)}</span>`
                : ""
            }
          </div>
          <span class="book-cover-pill">${escapeHTML(book.badge)}</span>
        `;

      return `
        <article class="book-item book-theme-${accent}">
          <div class="book-stage">
            <a
              href="${escapeHTML(book.link)}"
              class="book-3d"
              aria-label="${escapeHTML(copy.title)} — ${escapeHTML(copy.cta || "Get the Guide")}"
              ${externalAttrs}
            >
              <div class="book-spine" aria-hidden="true"></div>
              <div class="book-pages" aria-hidden="true"></div>
              <div class="book-cover">
                ${coverInterior}
              </div>
            </a>
          </div>

          <div class="book-details">
            <span class="book-meta-badge">${escapeHTML(book.badge)}</span>
            <h3 class="card-title">${escapeHTML(copy.title)}</h3>
            <p class="card-desc">${escapeHTML(copy.description)}</p>

            <div class="card-footer">
              <span class="card-price">${escapeHTML(book.price)}</span>
              <div class="book-actions">
                <a href="${escapeHTML(book.link)}" class="btn btn-primary btn-sm" ${externalAttrs}>
                  ${escapeHTML(copy.cta || "Get the Guide")}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function injectCatalogSchema() {
  const existing = document.getElementById("dynamic-catalog-schema");
  if (existing) existing.remove();

  const itemListElements = PRODUCTS.map((item, idx) => {
    const copy = getProductCopy(item, "en");
    const isBook = item.category === "book";
    const resolvedUrl = item.link.startsWith("http")
      ? item.link
      : `https://vibevaultco.com${item.link.startsWith("/") ? item.link : "/" + item.link}`;

    return {
      "@type": "ListItem",
      position: idx + 1,
      item: isBook
        ? {
            "@type": "Book",
            name: copy.title,
            description: copy.description,
            bookFormat: "https://schema.org/EBook",
            url: resolvedUrl,
            publisher: {
              "@type": "Organization",
              name: "VibeVault"
            }
          }
        : {
            "@type": "SoftwareApplication",
            name: copy.title,
            description: copy.description,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            url: resolvedUrl
          }
    };
  });

  const script = document.createElement("script");
  script.id = "dynamic-catalog-schema";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "VibeVault AI Tools, Make.com Automations & Digital Books",
    itemListElement: itemListElements
  });
  document.head.appendChild(script);
}

function bindUIEvents() {
  const filterButtons = document.querySelectorAll(".filter-pill");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter || "all";
      filterButtons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-selected", String(active));
      });
      renderVaultGrid();
    });
  });

  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  window.addEventListener("vibevault:langchange", (event) => {
    currentLang = event.detail?.lang || "en";
    renderVaultGrid();
    renderBookshelf();
  });

  initTiltElements("#contact-pass");
}

document.addEventListener("DOMContentLoaded", () => {
  bindUIEvents();
  renderVaultGrid();
  renderBookshelf();
  injectCatalogSchema();
});
