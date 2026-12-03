// about.js : show / hide facts
var list = document.getElementById("facts"), btn = document.getElementById("toggleFacts");
function label() { btn.textContent = list.hidden ? L("Show", "إظهار") : L("Hide", "إخفاء"); }
btn.addEventListener("click", function () { list.hidden = !list.hidden; label(); });
btn.removeAttribute("data-ar");   // label is managed by JS (depends on state)
document.addEventListener("langchange", label);
label();
