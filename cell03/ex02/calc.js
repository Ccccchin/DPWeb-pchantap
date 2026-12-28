const form = document.getElementById('calc-form');
const leftInput = document.getElementById('left');
const operatorSelect = document.getElementById('operator');
const rightInput = document.getElementById('right');

// Alert every 30 seconds
setInterval(() => {
  alert('Please, use me...');
}, 30000);

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const leftVal = leftInput.value.trim();
  const rightVal = rightInput.value.trim();
  const operator = operatorSelect.value;

  // Accept only positive integers (>= 0)
  const isPositiveInt = /^\d+$/;
  if (!isPositiveInt.test(leftVal) || !isPositiveInt.test(rightVal)) {
    alert('Error :(');
    return;
  }

  const a = parseInt(leftVal, 10);
  const b = parseInt(rightVal, 10);

  // Check for division or modulo by zero
  if ((operator === '/' || operator === '%') && b === 0) {
    const msg = "It's over 9000!";
    console.log(msg);
    alert(msg);
    return;
  }

  let result;
  switch (operator) {
    case '+':
      result = a + b;
      break;
    case '-':
      result = a - b;
      break;
    case '*':
      result = a * b;
      break;
    case '/':
      result = a / b;
      break;
    case '%':
      result = a % b;
      break;
  }

  console.log(result);
  alert(result);
});