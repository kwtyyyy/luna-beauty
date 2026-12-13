
const form = document.getElementById('booking-form');
const message = document.getElementById('form-message');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const name = form.elements.name.value.trim();

  if (!name) {
    message.textContent = 'Пожалуйста, укажи имя.';
    return;
  }

  message.textContent =
    'Спасибо, ' + name + '! Это демоверсия. ' +
    'Настоящая запись пока не отправляется.';

  form.reset();
});
