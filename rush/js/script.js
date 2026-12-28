$(document).ready(function () {
  $('.menu-btn').click(function () {
    $('.nav-menu').slideToggle();
  });

  $('.nav-menu a').click(function () {
    if ($(window).width() < 768) {
      $('.nav-menu').slideUp();
    }
  });

  $(window).scroll(function () {
    var pos = $(window).scrollTop() + 100;

    $('section').each(function () {
      var top = $(this).offset().top;
      var bottom = top + $(this).outerHeight();

      if (pos >= top && pos < bottom) {
        $('.nav-menu a').removeClass('active');
        $('.nav-menu a[href="#' + $(this).attr('id') + '"]').addClass('active');
      }
    });
  });
});