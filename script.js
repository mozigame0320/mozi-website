(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (!header || !toggle || !nav) return;

  var mq = window.matchMedia("(max-width: 760px)");

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "關閉選單" : "開啟選單");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  function closeMenu(restoreFocus) {
    if (toggle.getAttribute("aria-expanded") !== "true") return;
    setOpen(false);
    if (restoreFocus) toggle.focus();
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu(true);
  });

  document.addEventListener("click", function (event) {
    if (!mq.matches) return;
    if (toggle.getAttribute("aria-expanded") !== "true") return;
    if (header.contains(event.target)) return;
    closeMenu(false);
  });

  function syncViewport() {
    if (!mq.matches) setOpen(false);
  }

  if (mq.addEventListener) mq.addEventListener("change", syncViewport);
  else mq.addListener(syncViewport);
  window.addEventListener("resize", syncViewport);
})();
