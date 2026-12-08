
document.querySelectorAll('[data-scroll]').forEach(button => button.addEventListener('click', () => {
  const list = document.getElementById(button.dataset.target);
  list.scrollBy({left: Number(button.dataset.scroll) * Math.min(400, list.clientWidth * .8), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}));
document.querySelectorAll('form').forEach(form => form.addEventListener('submit', event => {
  event.preventDefault();
  form.querySelector('[role=status]').textContent = 'Пример заявки заполнен. Данные не отправлены.';
}));

const habitHero = document.querySelector('.habit-hero');
if (habitHero) {
  const examples = {
    food: ['Выбрать один привычный приём пищи', 'Например, заранее решить, что будет на обед завтра.'],
    activity: ['Найти время для короткой прогулки', 'Например, заранее решить, когда удобно выйти после работы.'],
    emotion: ['Сделать паузу перед привычным действием', 'Например, заметить, что Вы сейчас чувствуете, и записать это одной фразой.']
  };
  const buttons = habitHero.querySelectorAll('[data-choice]');
  buttons.forEach(button => button.addEventListener('click', () => {
    const choice = button.dataset.choice;
    const [title, text] = examples[choice];
    habitHero.dataset.habit = choice;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    habitHero.querySelector('.habit-panel strong').textContent = title;
    habitHero.querySelector('.habit-panel p:last-child').textContent = text;
  }));
}
