(function () {
  function getKnots3dBaseUrl() {
    var icon = document.querySelector('link[rel="icon"]');
    if (icon && icon.href) {
      try {
        return new URL("../../knots3d/index.html", icon.href).toString();
      } catch (_) {
        // fall through to relative fallback
      }
    }
    return new URL("../../assets/knots3d/index.html", window.location.href).toString();
  }

  function closeBox(box) {
    if (!box) return;
    var stage = box.querySelector(".knot3d-stage");
    var btn = box.querySelector(".knot3d-toggle");
    if (stage) {
      stage.innerHTML = "";
      stage.hidden = true;
    }
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      var label = btn.getAttribute("data-open-label") || "▶ 展開 3D 互動繩結動畫";
      btn.textContent = label;
    }
    box.classList.remove("is-open");
  }

  function openBox(box) {
    // Close any other active 3D player so at most 1 WebGL context exists on the page
    var openBoxes = document.querySelectorAll(".knot3d-box.is-open");
    openBoxes.forEach(function (other) {
      if (other !== box) closeBox(other);
    });

    var knotId = box.getAttribute("data-knot");
    var knotName = box.getAttribute("data-title") || "3D 互動繩結動畫";
    var stage = box.querySelector(".knot3d-stage");
    var btn = box.querySelector(".knot3d-toggle");
    if (!knotId || !stage || !btn) return;

    var url = new URL(getKnots3dBaseUrl());
    url.searchParams.set("knot", knotId);
    url.searchParams.set("embed", "1");
    url.searchParams.set("autoplay", "1");

    var iframe = document.createElement("iframe");
    iframe.className = "knot3d-frame";
    iframe.src = url.toString();
    iframe.title = knotName + " 3D 互動教學動畫";
    iframe.loading = "eager";
    iframe.setAttribute("allow", "fullscreen");

    stage.innerHTML = "";
    stage.appendChild(iframe);
    stage.hidden = false;

    box.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    btn.textContent = "✕ 收合 3D 互動動畫";
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!(target instanceof Element)) return;
    var btn = target.closest(".knot3d-toggle");
    if (!btn) return;
    var box = btn.closest(".knot3d-box");
    if (!box) return;

    if (box.classList.contains("is-open")) {
      closeBox(box);
    } else {
      openBox(box);
    }
  });
})();
