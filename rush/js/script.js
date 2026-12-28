$(function () {
  var $links    = $('.nav-links a[href^="#"]');
  var $sections = $('section[id]');
  var $toggle   = $('.nav-toggle');

  if (!$links.length || !$sections.length) return;

  function updateActiveLink() {
    var scrollTop = $(window).scrollTop();
    var navHeight = $('.site-nav').outerHeight() || 0;
    var line      = scrollTop + navHeight + 40;
    var currentId = $sections.first().attr('id');

    $sections.each(function () {
      if ($(this).offset().top <= line) {
        currentId = this.id;
      }
    });

    if (scrollTop + $(window).height() >= $(document).height() - 2) {
      currentId = $sections.last().attr('id');
    }

    $links.removeClass('active').removeAttr('aria-current');
    $links.filter('[href="#' + currentId + '"]')
          .addClass('active')
          .attr('aria-current', 'location');
  }

  $('.nav-links a').on('click', function () {
    $toggle.prop('checked', false);
  });

  var waiting = false;
  $(window).on('scroll resize', function () {
    if (waiting) return;
    waiting = true;
    window.requestAnimationFrame(function () {
      updateActiveLink();
      waiting = false;
    });
  });

  updateActiveLink();
});