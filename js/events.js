// events.js : form validation + show result using the DOM (bilingual messages)
var form = document.getElementById("regForm");
function setErr(id, inputId, en, ar) {
  var span = document.getElementById(id);
  span.dataset.en = en; span.dataset.ar2 = ar;
  span.textContent = en ? L(en, ar) : "";
  var input = document.getElementById(inputId);
  if (input && input.classList) { input.classList.toggle("bad", !!en); input.classList.toggle("good", !en); }
  return !en;
}
var last = null;
function renderResult() {
  var box = document.getElementById("result");
  if (!last) return;
  box.hidden = false;
  var ev = last.ev === "Code Cup" ? L("Code Cup", "كأس الكود") : L("Campus Hackathon", "هاكاثون الجامعة");
  box.innerHTML = "<h3>" + L("Registration received", "تم استلام التسجيل") + "</h3><p>" + L("Thanks ", "شكراً ") + "<strong></strong>! " + L("You are registered for ", "تم تسجيلك في ") + "<em></em> (" + L("year ", "الفرقة ") + last.year + ").</p><p>" + L("Interests: ", "الاهتمامات: ") + (last.interests.join(", ") || L("none", "لا يوجد")) + "</p>";
  box.querySelector("strong").textContent = last.name;
  box.querySelector("em").textContent = ev;
}
form.addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("fullname").value.trim();
  var email = document.getElementById("email").value.trim();
  var pass = document.getElementById("password").value;
  var ev = document.getElementById("event").value;
  var okName = setErr("errName", "fullname", name.length < 3 ? "Please enter your full name (3+ letters)." : "", "من فضلك أدخل اسمك الكامل (3 أحرف على الأقل).");
  var okEmail = setErr("errEmail", "email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email.", "أدخل بريداً إلكترونياً صحيحاً.");
  var okPass = setErr("errPass", "password", pass.length < 6 ? "Password must be at least 6 characters." : "", "يجب ألا تقل كلمة المرور عن 6 أحرف.");
  var okEv = setErr("errEvent", "event", ev === "" ? "Please choose an event." : "", "من فضلك اختر فعالية.");
  var okAgree = setErr("errAgree", "agree", document.getElementById("agree").checked ? "" : "You must accept the rules.", "يجب الموافقة على القواعد.");
  if (okName && okEmail && okPass && okEv && okAgree) {
    var year = document.querySelector("input[name=year]:checked").value;
    var interests = Array.from(document.querySelectorAll("input[name=int]:checked")).map(function (c) { return c.value; });
    last = { name: name, ev: ev, year: year, interests: interests };
    renderResult();
    form.reset();
  }
});
form.addEventListener("reset", function () {
  document.querySelectorAll(".err").forEach(function (s) { s.textContent = ""; s.dataset.en = ""; });
  document.querySelectorAll(".bad,.good").forEach(function (i) { i.classList.remove("bad", "good"); });
});
document.addEventListener("langchange", function () {
  document.querySelectorAll(".err").forEach(function (s) { if (s.dataset.en) s.textContent = L(s.dataset.en, s.dataset.ar2); });
  renderResult();
});
