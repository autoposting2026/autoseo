/**
 * ============================================================================
 * VIBEVAULT STEP 4 — Auto-Detect Multi-Language Engine & Switcher
 * File: assets/js/i18n.js
 * ============================================================================
 */

import {
  SUPPORTED_LANGUAGES,
  UI_TRANSLATIONS,
  PRODUCT_TRANSLATIONS
} from "../../data/translations.js";
import { PRODUCTS } from "../../data/products.js";

const STORAGE_KEY = "vv_lang";
const DEFAULT_LANG = "en";
const SUPPORTED_CODES = new Set(SUPPORTED_LANGUAGES.map((l) => l.code));

let activeLang = DEFAULT_LANG;

function hydrateProductTranslations() {
  PRODUCTS.forEach((product) => {
    const extras = PRODUCT_TRANSLATIONS[product.id];
    if (!extras) return;
    if (!product.translations) product.translations = {};
    Object.entries(extras).forEach(([langCode, copy]) => {
      if (!product.translations[langCode]) {
        product.translations[langCode] = copy;
      }
    });
  });
}

function normalizeLangCode(rawTag = "") {
  const base = String(rawTag).toLowerCase().trim().split("-")[0];
  return SUPPORTED_CODES.has(base) ? base : null;
}

function readSavedLanguage() {
  try {
    return normalizeLangCode(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function saveLanguageChoice(langCode) {
  try {
    window.localStorage.setItem(STORAGE_KEY, langCode);
  } catch {
    // Ignore storage restrictions in strict private browsing modes
  }
}

function detectInitialLanguage() {
  const urlLang = normalizeLangCode(
    new URLSearchParams(window.location.search).get("lang")
  );
  if (urlLang) return urlLang;

  const saved = readSavedLanguage();
  if (saved) return saved;

  const browserList =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || DEFAULT_LANG];

  for (const tag of browserList) {
    const matched = normalizeLangCode(tag);
    if (matched) return matched;
  }

  return DEFAULT_LANG;
}

function lookupKey(dict, path) {
  return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), dict);
}

function t(key, lang = activeLang) {
  const localized = lookupKey(UI_TRANSLATIONS[lang], key);
  if (typeof localized === "string") return localized;
  const fallback = lookupKey(UI_TRANSLATIONS[DEFAULT_LANG], key);
  return typeof fallback === "string" ? fallback : "";
}

function applyLanguage(langCode, { persist = false } = {}) {
  const resolved = normalizeLangCode(langCode) || DEFAULT_LANG;
  const meta =
    SUPPORTED_LANGUAGES.find((l) => l.code === resolved) || SUPPORTED_LANGUAGES[0];

  activeLang = resolved;
  window.__VIBEVAULT_LANG__ = resolved;

  if (persist) {
    saveLanguageChoice(resolved);
  }

  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;

  const localizedTitle = t("meta.title", resolved);
  if (localizedTitle) document.title = localizedTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  const localizedDesc = t("meta.description", resolved);
  if (metaDesc && localizedDesc) {
    metaDesc.setAttribute("content", localizedDesc);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const text = t(key, resolved);
    if (text) {
      el.textContent = text;
    }
  });

  const copyBtn = document.getElementById("contact-copy-btn");
  if (copyBtn) {
    copyBtn.dataset.copiedLabel = t("contact.copiedBtn", resolved) || "Copied ✓";
  }

  const currentCodeEl = document.getElementById("current-lang-code");
  if (currentCodeEl) {
    currentCodeEl.textContent = meta.short;
  }

  document.querySelectorAll(".lang-option").forEach((opt) => {
    opt.setAttribute("aria-selected", String(opt.dataset.lang === resolved));
  });

  window.dispatchEvent(
    new CustomEvent("vibevault:langchange", {
      detail: { lang: resolved, dir: meta.dir }
    })
  );
}

function initLanguageSwitcher() {
  const switcher = document.getElementById("lang-switcher");
  const toggleBtn = document.getElementById("lang-toggle");
  const menu = document.getElementById("lang-menu");
  if (!switcher || !toggleBtn || !menu) return;

  menu.innerHTML = SUPPORTED_LANGUAGES.map(
    (lang) => `
      <li role="none">
        <button
          type="button"
          class="lang-option"
          role="option"
          data-lang="${lang.code}"
          aria-selected="${lang.code === activeLang}"
        >
          <span class="lang-native">${lang.name}</span>
          <span class="lang-tag">${lang.short}</span>
        </button>
      </li>
    `
  ).join("");

  function openMenu() {
    menu.hidden = false;
    toggleBtn.setAttribute("aria-expanded", "true");
    switcher.classList.add("is-open");
  }

  function closeMenu({ focusToggle = false } = {}) {
    menu.hidden = true;
    toggleBtn.setAttribute("aria-expanded", "false");
    switcher.classList.remove("is-open");
    if (focusToggle) toggleBtn.focus();
  }

  toggleBtn.addEventListener("click", () => {
    if (menu.hidden) {
      openMenu();
    } else {
      closeMenu();
    }
  });

  menu.addEventListener("click", (e) => {
    const option = e.target.closest(".lang-option");
    if (!option) return;
    applyLanguage(option.dataset.lang, { persist: true });
    closeMenu({ focusToggle: true });
  });

  document.addEventListener("click", (e) => {
    if (!menu.hidden && !switcher.contains(e.target)) {
      closeMenu();
    }
  });

  switcher.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) {
      e.preventDefault();
      closeMenu({ focusToggle: true });
      return;
    }

    if (menu.hidden) return;
    const options = Array.from(menu.querySelectorAll(".lang-option"));
    const currentIdx = options.indexOf(document.activeElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      options[(currentIdx + 1) % options.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      options[(currentIdx - 1 + options.length) % options.length]?.focus();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateProductTranslations();
  activeLang = detectInitialLanguage();
  initLanguageSwitcher();
  applyLanguage(activeLang, { persist: false });
});
