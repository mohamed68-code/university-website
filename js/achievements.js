// achievements.js : filter table rows by year
var buttons = document.querySelectorAll(".filter");
var rows = document.querySelectorAll("#achTable tbody tr");
buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var y = btn.dataset.year, count = 0;
    buttons.forEach(function (b) { b.classList.remove("on"); });
    btn.classList.add("on");
    rows.forEach(function (r) {
      var show = y === "all" || r.dataset.year === y;
      r.style.display = show ? "" : "none";
      if (show) count++;
    });
    document.getElementById("rowCount").textContent = count;
  });
});
