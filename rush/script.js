$(function () {
  // Filter movement rows by their historical period.
  $(".filter-btn").on("click", function () {
    const selected = $(this).data("filter");
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    let visibleCount = 0;
    $(".movement-row").each(function () {
      const matches = selected === "all" || $(this).data("period") === selected;
      $(this).stop(true, true).toggle(matches);
      if (matches) visibleCount++;
    });
    $(".filter-empty").prop("hidden", visibleCount !== 0);
  });

  // Artwork lightbox: copy the clicked image and its catalogue details.
  $(".artwork-trigger").on("click", function () {
    const $image = $(this);
    $("#lightboxImage").attr({ src: $image.attr("src"), alt: $image.attr("alt") });
    $("#lightboxTitle").text($image.data("title"));
    $("#lightboxMeta").text($image.data("artist") + " · " + $image.data("year"));
    $("#lightbox").addClass("open").attr("aria-hidden", "false");
    $("body").css("overflow", "hidden");
    $("#lightboxClose").trigger("focus");
  });

  function closeLightbox() {
    $("#lightbox").removeClass("open").attr("aria-hidden", "true");
    $("#lightboxImage").attr("src", "");
    $("body").css("overflow", "");
  }
  $("#lightboxClose").on("click", closeLightbox);
  $("#lightbox").on("click", function (event) {
    if (event.target === this) closeLightbox();
  });
  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && $("#lightbox").hasClass("open")) closeLightbox();
  });

  // Timeline anchors use smooth scrolling and keep the URL hash in sync.
  $(".timeline a").on("click", function (event) {
    const target = $(this).attr("href");
    if ($(target).length) {
      event.preventDefault();
      $("html, body").animate({ scrollTop: $(target).offset().top - 86 }, 550);
      history.replaceState(null, "", target);
    }
  });

  // Optional reading mode. This changes only the page's CSS theme.
  $("#modeToggle").on("click", function () {
    $("body").toggleClass("dark-mode");
    const enabled = $("body").hasClass("dark-mode");
    $(this).attr("aria-pressed", enabled ? "true" : "false");
    $(this).find("span:last-child").text(enabled ? "LIGHT MODE" : "READING MODE");
  });
});