// index.js : animated counters + greeting (DOM changes)
var counters = document.querySelectorAll(".num");
function fmt(n) { return n.toLocaleString(curLang() === "ar" ? "ar-EG" : "en-US") + "+"; }
var cio = new IntersectionObserver(function (entries) {
  entries.forEach(function (en) {
    if (!en.isIntersecting) return;
    var el = en.target, target = Number(el.dataset.target), now = 0, step = Math.ceil(target / 60);
    var timer = setInterval(function () {
      now += step;
      if (now >= target) { now = target; clearInterval(timer); }
      el.dataset.val = now; el.textContent = fmt(now);
    }, 25);
    cio.unobserve(el);
  });
}, { threshold: 0.4 });
counters.forEach(function (el) { cio.observe(el); });

var greetState = false;
function renderGreeting() {
  if (!greetState) return;
  var h = new Date().getHours();
  var msg = h < 12 ? L("Good morning!", "صباح الخير!") : h < 18 ? L("Good afternoon!", "مساء الخير!") : L("Good evening!", "مساء النور!");
  document.getElementById("greeting").textContent = msg + " " + L("Welcome to CIS Platform.", "أهلاً بك في منصة الكلية.");
}
document.getElementById("greetBtn").addEventListener("click", function () { greetState = true; renderGreeting(); });
document.addEventListener("langchange", function () {
  renderGreeting();
  counters.forEach(function (el) { if (el.dataset.val) el.textContent = fmt(Number(el.dataset.val)); });
});
