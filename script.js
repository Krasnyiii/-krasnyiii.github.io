const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Открыть меню');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');

form.addEventListener('submit', event => {
  event.preventDefault();

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2) {
    status.textContent = 'Введите имя: минимум два символа.';
    form.elements.name.focus();
    return;
  }
  if (!emailPattern.test(email)) {
    status.textContent = 'Введите корректный адрес электронной почты. Проверьте наличие символа @ и домена.';
    form.elements.email.focus();
    return;
  }
  if (message.length < 5) {
    status.textContent = 'Сообщение должно содержать не менее пяти символов.';
    form.elements.message.focus();
    return;
  }

  // mailto: не отправляет письмо самостоятельно: он передаёт заполненный текст почтовой программе пользователя.
  const subject = encodeURIComponent('Заявка на фотосъёмку от ' + name);
  const body = encodeURIComponent('Имя: ' + name + '\nЭлектронная почта: ' + email + '\n\nСообщение:\n' + message);
  status.textContent = 'Данные проверены. Открываем почтовую программу с подготовленным письмом.';
  window.location.href = 'mailto:example@mail.ru?subject=' + subject + '&body=' + body;
});
