const forms = [
  document.getElementById('createForm'),
  document.getElementById('updateForm'),
];

function trimFields(form) {
  const inputs = Array.from(form.querySelectorAll('input[type="text"], textarea'));
  inputs.forEach((input) => {
    input.value = input.value.trim();
  });
}

function showError(input, message) {
  const label = input.closest('label');
  if (!label) return;
  const error = label.querySelector('.error-message');
  input.classList.add('error-border');
  if (error) error.textContent = message;
}

function clearErrors(form) {
  form.querySelectorAll('.error-message').forEach((el) => (el.textContent = ''));
  form.querySelectorAll('.error-border').forEach((el) => el.classList.remove('error-border'));
}

const modal = document.getElementById('detailModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalFooter = document.getElementById('modalFooter');
const modalClose = document.getElementById('modalClose');
const modalBuy = document.getElementById('modalBuy');

forms.forEach((form) => {
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors(form);
    trimFields(form);

    const inputs = Array.from(form.querySelectorAll('input[required]'));
    let valid = true;

    inputs.forEach((input) => {
      if (!input.value.trim()) {
        valid = false;
        showError(input, 'Це поле обов’язкове');
      }
    });

    if (!valid) {
      return;
    }

    form.reset();
    alert('Форма успішно відправлена!');
  });
});

function openModal(title, description, footer, courseName) {
  if (!modal || !modalTitle || !modalDescription || !modalFooter) return;
  modalTitle.textContent = title;
  modalDescription.textContent = description;
  modalFooter.textContent = footer;
  modalBuy.dataset.course = courseName;
  modal.classList.add('active');
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('active');
}

document.querySelectorAll('.card-actions .primary').forEach((button) => {
  button.addEventListener('click', () => {
    openModal(
      button.dataset.title || 'Курс',
      button.dataset.description || 'Огляд курсу',
      button.dataset.footer || '',
      button.dataset.title || '',
    );
  });
});

document.querySelectorAll('.card-actions .secondary').forEach((button) => {
  button.addEventListener('click', () => {
    const courseName = button.dataset.buy || 'курс';
    alert(`Ви додали до кошика: ${courseName}`);
  });
});

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

if (modalBuy) {
  modalBuy.addEventListener('click', () => {
    const courseName = modalBuy.dataset.course || 'курс';
    alert(`Перехід до покупки: ${courseName}`);
    closeModal();
  });
}
