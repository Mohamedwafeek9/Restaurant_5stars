// 1. Mobile menu
const menuBtn = document.querySelector('#menu-btn');
menuBtn.addEventListener('click', () => {
  const isOpen = document.querySelector('#nav').classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', isOpen);
});

// 2. Dark mode, remembered in localStorage
const themeBtn = document.querySelector('#theme-btn');
function setDark(isDark) {
  document.body.classList.toggle('dark', isDark);
  themeBtn.textContent = isDark ? 'Light mode' : 'Dark mode';
}
setDark(localStorage.getItem('theme') === 'dark');
themeBtn.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark');
  setDark(isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// 3. Menu search and filters (menu.html only)
const search = document.querySelector('#search');
if (search) {
  const veg = document.querySelector('#veg');
  const buttons = document.querySelectorAll('.filter');
  let category = 'all';

  function filterDishes() {
    const word = search.value.trim().toLowerCase();
    let shown = 0;
    document.querySelectorAll('.dishes li').forEach((dish) => {
      const match =
        (category === 'all' || dish.dataset.category === category) &&
        (!veg.checked || dish.dataset.veg === '1') &&
        dish.textContent.toLowerCase().includes(word);
      dish.hidden = !match;
      if (match) shown++;
    });
    document.querySelector('#no-results').hidden = shown > 0;
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      category = button.dataset.filter;
      buttons.forEach((b) => b.classList.toggle('active', b === button));
      filterDishes();
    });
  });
  search.addEventListener('input', filterDishes);
  veg.addEventListener('change', filterDishes);
}

// 4. FAQ accordion (location.html only)
document.querySelectorAll('.question').forEach((question) => {
  question.addEventListener('click', () => {
    const answer = question.nextElementSibling;
    answer.hidden = !answer.hidden;
    question.setAttribute('aria-expanded', !answer.hidden);
  });
});

// 5. Form validation (reservation.html only)
const form = document.querySelector('#booking');
if (form) {
  // Today's date as YYYY-MM-DD in the visitor's time zone
  const today = new Date().toLocaleDateString('en-CA');

  // Each rule returns an error message, or '' when the value is fine
  const rules = {
    name: (v) => (v.length >= 2 ? '' : 'Enter your name (at least 2 letters).'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter an email like name@example.com.'),
    date: (v) => {
      if (!v || v < today) return 'Choose today or a later date.';
      return new Date(v).getUTCDay() === 1 ? 'We are closed on Mondays.' : '';
    },
    time: (v) => (v >= '13:00' && v <= '22:00' ? '' : 'Choose a time from 13:00 to 22:00.'),
    guests: (v) => (Number.isInteger(Number(v)) && v >= 1 && v <= 10 ? '' : 'Enter a whole number from 1 to 10.'),
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // stop the page from reloading
    let valid = true;
    for (const id in rules) {
      const input = document.getElementById(id);
      const message = rules[id](input.value.trim());
      document.getElementById(id + '-error').textContent = message;
      input.setAttribute('aria-invalid', message !== '');
      if (message) valid = false;
    }
    document.querySelector('#success').textContent = valid
      ? 'Your request passed all checks. This demo does not send it.'
      : '';
    if (valid) form.reset();
  });
}
