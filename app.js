const toast = document.getElementById('toast');
const items = document.querySelectorAll('.section-item');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
}

items.forEach(item => {
  item.addEventListener('click', event => {
    event.preventDefault();
    const name = item.dataset.name || 'sección';
    showToast(`Aquí puedes abrir el plano de: ${name}`);
  });
});
