
$(document).ready(function () {

    $(".filter-btn").click(function () {

        let filter = $(this).attr("data-filter");

        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        $(".movement").each(function () {

            let period = $(this).attr("data-period");

            if (filter === "all" || filter === period) {
                $(this).show();
            } else {
                $(this).hide();
            }

        });

    });


    $(".artwork-image").click(function () {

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

        $("#lightbox").addClass("show");

    });


    $("#close-lightbox").click(function () {
        $("#lightbox").removeClass("show");
    });


    $("#lightbox").click(function (event) {

        if (event.target === this) {
            $("#lightbox").removeClass("show");
        }

    });


    $(document).keydown(function (event) {

        if (event.key === "Escape") {
            $("#lightbox").removeClass("show");
        }

    });


    $(".timeline-item").click(function (event) {

        let target = $(this).attr("href");

        if ($(target).length > 0) {

            event.preventDefault();

            $("html, body").animate({
                scrollTop: $(target).offset().top - 20
            }, 700);

        }

    });


    $("#theme-toggle").click(function () {

        $("body").toggleClass("dark-mode");

        if ($("body").hasClass("dark-mode")) {
            $(this).text("Light Mode");
        } else {
            $(this).text("Dark Mode");
        }

    });


    $(".artwork-image").hover(

        function () {
            $(this).css("opacity", "0.85");
        },

        function () {
            $(this).css("opacity", "1");
        }

    );

});
