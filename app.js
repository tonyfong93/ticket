const form = document.querySelector('#preferences');
const dialog = document.querySelector('#confirmation');
const seating = document.querySelector('#seating');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  seating.setCustomValidity(seating.value.trim() ? '' : 'Enter a seating or price preference.');
  if (!form.reportValidity()) return;

  document.querySelector('#summary-date').textContent = form.elements.date.value;
  document.querySelector('#summary-quantity').textContent = form.elements.quantity.value;
  document.querySelector('#summary-seating').textContent = seating.value.trim();
  document.querySelector('#summary-budget').textContent =
    `HK$${Number(form.elements.budget.value).toLocaleString('en-HK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  dialog.showModal();
});

seating.addEventListener('input', () => seating.setCustomValidity(''));
document.querySelector('#back').addEventListener('click', () => dialog.close());
