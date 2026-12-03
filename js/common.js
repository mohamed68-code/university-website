// common.js : shared behaviour - language (AR/EN + RTL), theme (dark/light), menu, scroll effects
var root = document.documentElement;
function curLang() { return root.lang === "ar" ? "ar" : "en"; }
// L("english", "arabic") returns the text for the current language
function L(en, ar) { return curLang() === "ar" ? ar : en; }

function applyLang(lang) {
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  localStorage.setItem("lang", lang);
  document.querySelectorAll("[data-ar]").forEach(function (el) {
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;   // remember the English original
    var txt = lang === "ar" ? el.getAttribute("data-ar") : el.dataset.en;
    if (el.tagName === "TITLE") document.title = txt; else el.innerHTML = txt;
  });
  document.querySelectorAll("[data-ar-ph]").forEach(function (el) {
    if (el.dataset.enPh === undefined) el.dataset.enPh = el.placeholder;
    el.placeholder = lang === "ar" ? el.getAttribute("data-ar-ph") : el.dataset.enPh;
  });
  document.getElementById("langBtn").textContent = lang === "ar" ? "EN" : "AR";
  document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
}
function applyTheme(t) {
  root.setAttribute("data-theme", t);
  localStorage.setItem("theme", t);
  document.getElementById("themeBtn").innerHTML = t === "dark" ? "&#9728;" : "&#9790;";
}

document.getElementById("langBtn").addEventListener("click", function () {
  applyLang(curLang() === "ar" ? "en" : "ar");
});
document.getElementById("themeBtn").addEventListener("click", function () {
  applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});
document.getElementById("menuToggle").addEventListener("click", function () {
  document.getElementById("navLinks").classList.toggle("open");
});
document.getElementById("toTop").addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// scroll progress bar + header shadow
window.addEventListener("scroll", function () {
  var h = document.documentElement.scrollHeight - window.innerHeight;
  document.getElementById("progress").style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
  document.getElementById("siteHeader").classList.toggle("scrolled", window.scrollY > 10);
});

// reveal sections when they scroll into view
var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

applyTheme(root.getAttribute("data-theme"));
applyLang(curLang());
