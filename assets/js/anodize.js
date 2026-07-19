/* Anodize — small, dependency-free progressive enhancements. */
(function () {
  "use strict";

  /* Dismissible announcement bar, remembered per banner id. */
  var banner = document.getElementById("an-banner");
  if (banner) {
    var key = "anodize:banner:" + (banner.dataset.bannerId || "default");
    try {
      if (localStorage.getItem(key) === "dismissed") banner.hidden = true;
    } catch (e) {}

    var close = banner.querySelector(".an-banner__close");
    if (close) {
      close.addEventListener("click", function () {
        banner.hidden = true;
        try { localStorage.setItem(key, "dismissed"); } catch (e) {}
      });
    }
  }

  /* Off-canvas chapter drawer on small screens. */
  var burger = document.getElementById("an-burger");
  var scrim = document.getElementById("an-scrim");
  function setDrawer(open) {
    document.body.classList.toggle("an-drawer-open", open);
    if (burger) burger.setAttribute("aria-expanded", String(open));
    if (scrim) scrim.hidden = !open;
  }
  if (burger) burger.addEventListener("click", function () {
    setDrawer(!document.body.classList.contains("an-drawer-open"));
  });
  if (scrim) scrim.addEventListener("click", function () { setDrawer(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setDrawer(false);
  });

  /* Copy button on every code block. */
  document.querySelectorAll(".an-prose pre").forEach(function (pre) {
    var wrap = document.createElement("div");
    wrap.className = "an-codewrap";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "an-copy";
    btn.textContent = "copy";
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(pre.innerText).then(function () {
        btn.textContent = "copied";
        btn.classList.add("is-done");
        setTimeout(function () {
          btn.textContent = "copy";
          btn.classList.remove("is-done");
        }, 1600);
      });
    });
    wrap.appendChild(btn);
  });

  /* Linkable headings. */
  document.querySelectorAll(".an-prose h2[id], .an-prose h3[id]").forEach(function (h) {
    var a = document.createElement("a");
    a.className = "an-anchor";
    a.href = "#" + h.id;
    a.textContent = "#";
    a.setAttribute("aria-label", "Link to this section");
    h.appendChild(a);
  });

  /* Keep the active chapter in view when the sidebar is long. */
  var active = document.querySelector(".an-side__item.is-active");
  if (active) {
    var side = document.getElementById("an-side");
    var top = active.offsetTop - side.clientHeight / 2;
    if (top > 0) side.scrollTop = top;
  }
})();
