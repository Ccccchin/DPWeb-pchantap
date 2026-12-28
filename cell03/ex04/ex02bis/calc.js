$(function () {
  const $leftInput = $('#left');
  const $operatorSelect = $('#operator');
  const $rightInput = $('#right');

  setInterval(function () {
    alert('Please, use me...');
  }, 30000);

  $('#calc-form').on('submit', function (event) {
    event.preventDefault();

    const leftVal = $leftInput.val().trim();
    const rightVal = $rightInput.val().trim();
    const operator = $operatorSelect.val();

    const isPositiveInt = /^\d+$/;
    if (!isPositiveInt.test(leftVal) || !isPositiveInt.test(rightVal)) {
      alert('Error :(');
      return;
    }

    const a = parseInt(leftVal, 10);
    const b = parseInt(rightVal, 10);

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
});
