// Light / dark switch. Follows the device setting until the visitor clicks.
(function () {
  var root = document.documentElement, icon = document.getElementById("theme-icon");
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  function apply(t) {
    if (t === "dark") root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
    if (icon) icon.className = t === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
  }
  apply(saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  var b = document.querySelector("#theme-toggle a");
  if (b) {
    b.tabIndex = 0;
    var flip = function (e) {
      e.preventDefault();
      var t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(t); try { localStorage.setItem("theme", t); } catch (x) {}
    };
    b.addEventListener("click", flip);
    b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") flip(e); });
  }
})();
