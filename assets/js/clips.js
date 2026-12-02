/* Клипы: по клику на превью подставляется youtube-nocookie iframe.
   Без JS превью остаётся обычной ссылкой на YouTube. */
(function () {
  function play(card) {
    var id = card.getAttribute("data-youtube");
    if (!id) return;
    var thumb = card.querySelector(".clip-thumb");
    if (!thumb || card.querySelector("iframe")) return;
    var titleEl = card.querySelector(".clip-title");
    var title = titleEl ? titleEl.textContent : "Видео";
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1";
    iframe.title = title;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    var frame = document.createElement("div");
    frame.className = "clip-frame";
    frame.appendChild(iframe);
    thumb.replaceWith(frame);
  }

  document.addEventListener("click", function (e) {
    var thumb = e.target.closest(".clip-card[data-youtube] .clip-thumb");
    if (!thumb) return;
    e.preventDefault();
    play(thumb.closest(".clip-card"));
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var thumb = e.target.closest(".clip-card[data-youtube] .clip-thumb");
    if (!thumb) return;
    e.preventDefault();
    play(thumb.closest(".clip-card"));
  });
})();
