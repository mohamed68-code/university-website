// hall-of-fame.js : highlight a random row
var picked = null;
function showWinner() {
  if (!picked) return;
  var cell = picked.children[1];
  var name = curLang() === "ar" ? cell.getAttribute("data-ar") : cell.dataset.en || cell.textContent;
  document.getElementById("winner").textContent = L("Congratulations ", "مبروك ") + name + (curLang() === "ar" ? "! 🎉" : "! 🎉");
}
document.getElementById("shuffle").addEventListener("click", function () {
  var rows = document.querySelectorAll(".board tr:not(:first-child)");
  rows.forEach(function (r) { r.classList.remove("hl"); });
  picked = rows[Math.floor(Math.random() * rows.length)];
  picked.classList.add("hl");
  showWinner();
});
document.addEventListener("langchange", showWinner);
