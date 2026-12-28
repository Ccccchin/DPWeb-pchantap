$(document).ready(function () {

    // Movement Filter
    $(".filter-btn").click(function () {

        let filter = $(this).attr("data-filter");

        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        $(".movement").each(function () {

            let period = $(this).attr("data-period");

            if (filter === "all" || filter === period) {
                $(this).stop(true, true).fadeIn(300);
            } else {
                $(this).stop(true, true).fadeOut(300);
            }

        });

    });


    // Artwork Lightbox
    $(".artwork-image").css("cursor", "pointer");

    $(".artwork-image").on("click", function (event) {

        event.preventDefault();

        let imageSrc = $(this).attr("src");
        let imageAlt = $(this).attr("alt");
        let title = $(this).attr("data-title");
        let artist = $(this).attr("data-artist");
        let year = $(this).attr("data-year");

        $("#lightbox-image").attr("src", imageSrc);
        $("#lightbox-image").attr("alt", imageAlt);

        $("#lightbox-title").text(title);
        $("#lightbox-artist").text(artist);
        $("#lightbox-year").text(year);

        $("#lightbox").addClass("active");

    });


    // Close Lightbox
    $("#close-lightbox").on("click", function (event) {

        event.stopPropagation();
        $("#lightbox").removeClass("active");

    });


    // Close when clicking outside
    $("#lightbox").on("click", function (event) {

        if (event.target === this) {
            $("#lightbox").removeClass("active");
        }

    });


    // Prevent closing when clicking artwork
    $(".lightbox-content").on("click", function (event) {
        event.stopPropagation();
    });


    // Close with Escape
    $(document).on("keydown", function (event) {

        if (event.key === "Escape") {
            $("#lightbox").removeClass("active");
        }

    });


    // Dark Mode
    $("#theme-toggle").on("click", function () {

        $("body").toggleClass("dark-mode");

        if ($("body").hasClass("dark-mode")) {
            $(this).text("Light Mode");
        } else {
            $(this).text("Dark Mode");
        }

    });


    // Artwork Hover Effect
    $(".artwork-image").hover(

        function () {
            $(this).css("opacity", "0.85");
        },

        function () {
            $(this).css("opacity", "1");
        }

    );

});