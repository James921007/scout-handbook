(function () {
  function closeVideoBox(box) {
    if (!box) return;
    var stage = box.querySelector(".kvid-stage");
    var btn = box.querySelector(".kvid-toggle");
    if (stage) {
      stage.innerHTML = "";
      stage.hidden = true;
    }
    if (btn) {
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = btn.getAttribute("data-open-label") || "▶ 展開實拍教學動畫";
    }
    box.classList.remove("is-open");
  }

  function openVideoBox(box) {
    // Only allow 1 embedded video active at a time so audio never overlaps
    document.querySelectorAll(".kvid-box.is-open").forEach(function (other) {
      if (other !== box) closeVideoBox(other);
    });

    var vid = box.getAttribute("data-yt");
    var title = box.getAttribute("data-title") || "繩結實拍教學影片";
    var source = box.getAttribute("data-source") || "YouTube";
    var akUrl = box.getAttribute("data-ak") || "";
    var stage = box.querySelector(".kvid-stage");
    var btn = box.querySelector(".kvid-toggle");
    if (!vid || !stage || !btn) return;

    var iframeSrc =
      "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(vid) +
      "?rel=0&modestbranding=1&autoplay=1";

    var footerLinks =
      '<a href="https://www.youtube.com/watch?v=' +
      encodeURIComponent(vid) +
      '" target="_blank" rel="noopener">↗ YouTube 原片（' +
      source +
      "）</a>";
    if (akUrl) {
      footerLinks +=
        ' <span class="kvid-sep">｜</span> <a href="' +
        akUrl +
        '" target="_blank" rel="noopener">↗ Animated Knots 逐格互動頁</a>';
    }

    stage.innerHTML =
      '<div class="kvid-ratio">' +
      '  <iframe class="kvid-iframe" src="' +
      iframeSrc +
      '" title="' +
      title +
      '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>' +
      "</div>" +
      '<div class="kvid-foot">' +
      '  <span class="kvid-tip">提示：可於右下角齒輪切換 0.5× 慢動作；暫停時按鍵盤「,」「.」可逐格微調</span>' +
      '  <span class="kvid-links">' +
      footerLinks +
      "</span>" +
      "</div>";
    stage.hidden = false;

    box.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    btn.textContent = "✕ 收合教學動畫";
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (!(target instanceof Element)) return;
    var btn = target.closest(".kvid-toggle");
    if (!btn) return;
    var box = btn.closest(".kvid-box");
    if (!box) return;

    if (box.classList.contains("is-open")) {
      closeVideoBox(box);
    } else {
      openVideoBox(box);
    }
  });
})();
