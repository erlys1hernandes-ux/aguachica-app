/* ===========================================================
   Aguachica Tourism App — Language toggle (EN / ES)
   Usage: elements with [data-en] and [data-es] attributes hold
   text for each language; setLang() swaps which one is visible.
   =========================================================== */

const LANG_KEY = "aguachica_lang";

function getLang() {
  return localStorage_safe_get(LANG_KEY) || "es";
}

/* localStorage can throw in some sandboxed contexts (e.g. file:// in
   some browsers). Wrap access so the app still works if it's blocked. */
function localStorage_safe_get(key) {
  try { return window.localStorage.getItem(key); }
  catch (e) { return null; }
}
function localStorage_safe_set(key, value) {
  try { window.localStorage.setItem(key, value); }
  catch (e) { /* no-op */ }
}

function applyLang(lang) {
  document.documentElement.setAttribute("lang", lang);

  document.querySelectorAll("[data-en]").forEach(el => {
    el.style.display = lang === "en" ? "" : "none";
  });
  document.querySelectorAll("[data-es]").forEach(el => {
    el.style.display = lang === "es" ? "" : "none";
  });

  document.querySelectorAll(".lang-toggle button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  // Fill any [data-ui] elements from the UI dictionary in content.js
  if (typeof UI !== "undefined") {
    document.querySelectorAll("[data-ui]").forEach(el => {
      const key = el.getAttribute("data-ui");
      if (UI[lang] && UI[lang][key] !== undefined) {
        el.textContent = UI[lang][key];
      }
    });
  }
}

function setLang(lang) {
  localStorage_safe_set(LANG_KEY, lang);
  applyLang(lang);
  document.dispatchEvent(new CustomEvent("langchange"));
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang(getLang());

  document.querySelectorAll(".lang-toggle button").forEach(btn => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
});
