const chips = document.querySelectorAll('.chip');
chips.forEach(c => c.addEventListener('click', () => {
  chips.forEach(x => x.classList.remove('on'));
  c.classList.add('on');
}));

const cards = document.querySelectorAll('.card');
cards.forEach(c => c.addEventListener('keydown', e => {
  if (e.key === 'Enter') c.querySelector('.mark')?.click();
}));
