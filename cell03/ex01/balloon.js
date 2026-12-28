const balloon = document.getElementById('balloon');

const colors = ['red', 'green', 'blue'];
const MIN_SIZE = 200;
const MAX_SIZE = 420;

let size = MIN_SIZE;
let colorIndex = 0;

function updateBalloon() {
  balloon.style.width = `${size}px`;
  balloon.style.height = `${size}px`;
  balloon.style.backgroundColor = colors[colorIndex];
}

balloon.addEventListener('click', () => {
  size += 10;

  if (size > MAX_SIZE) {
    size = MIN_SIZE;
    colorIndex = 0;
  } else {
    colorIndex = (colorIndex + 1) % colors.length;
  }

  updateBalloon();
});

balloon.addEventListener('mouseleave', () => {
  if (size > MIN_SIZE) {
    size -= 5;
    if (size < MIN_SIZE) {
      size = MIN_SIZE;
    }
  }

  colorIndex = (colorIndex - 1 + colors.length) % colors.length;
  updateBalloon();
});