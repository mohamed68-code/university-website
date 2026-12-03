// projects.js : live search + filter (works in both languages)
var search = document.getElementById("search");
var kindSel = document.getElementById("kindSel");
var cards = document.querySelectorAll(".project");
function applyFilter() {
  var q = search.value.trim().toLowerCase(), kind = kindSel.value, shown = 0;
  cards.forEach(function (c) {
    var text = (c.textContent + " " + (c.querySelector("h3").dataset.ar || "") + " " + (c.querySelector("p").dataset.ar || "")).toLowerCase();
    var ok = text.includes(q) && (kind === "all" || c.dataset.kind === kind);
    c.style.display = ok ? "" : "none";
    if (ok) shown++;
  });
  document.getElementById("noResult").hidden = shown !== 0;
}
search.addEventListener("input", applyFilter);
kindSel.addEventListener("change", applyFilter);
