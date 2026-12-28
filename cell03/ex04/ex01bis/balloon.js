$(function () {
  const $balloon = $('#balloon');
  const colors = ['red', 'green', 'blue'];
  const MIN_SIZE = 200;
  const MAX_SIZE = 420;

  let size = MIN_SIZE;
  let colorIndex = 0;

  function updateBalloon() {
    $balloon.css({
      width: `${size}px`,
      height: `${size}px`,
      'background-color': colors[colorIndex]
    });
  }

  $balloon.on('click', function () {
    size += 10;

    if (size > MAX_SIZE) {
      size = MIN_SIZE;
      colorIndex = 0;
    } else {
      colorIndex = (colorIndex + 1) % colors.length;
    }

    updateBalloon();
  });

  $balloon.on('mouseleave', function () {
    if (size > MIN_SIZE) {
      size -= 5;
      if (size < MIN_SIZE) {
        size = MIN_SIZE;
      }
    }

    colorIndex = (colorIndex - 1 + colors.length) % colors.length;
    updateBalloon();
  });
});
