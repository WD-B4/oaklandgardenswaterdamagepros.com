(function () {
  "use strict";
  var BP = 900;
  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("navmenu");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Close" : "Menu";
    });
  }
  var toggles = document.querySelectorAll(".drop-toggle");
  for (var i = 0; i < toggles.length; i++) {
    toggles[i].addEventListener("click", function (e) {
      if (window.innerWidth > BP) { return; }
      var li = e.currentTarget.parentNode;
      var open = li.classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  window.addEventListener("resize", function () {
    if (window.innerWidth > BP && menu) {
      menu.classList.remove("open");
      if (btn) { btn.setAttribute("aria-expanded", "false"); btn.textContent = "Menu"; }
    }
  });
  var fc = document.querySelector(".floatcall");
  var ft = document.querySelector("footer.site-footer");
  if (fc && ft && "IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      fc.classList.toggle("hide", en[0].isIntersecting);
    }, { threshold: 0.05 }).observe(ft);
  }
})();
