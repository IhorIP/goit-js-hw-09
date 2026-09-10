const STORAGE_KEY = 'feedback-form-state';

const form = document.querySelector('.feedback-form');

// 1 - Об'єкт для актуальних даних форми
let formData = {
  email: '',
  message: '',
};

// 3 - При завантаженні сторінки перевіряємо, чи є збережені дані
const savedData = localStorage.getItem(STORAGE_KEY);

if (savedData) {
  formData = JSON.parse(savedData);

  // Підставляємо збережені значення в поля форми,
  // щоб після оновлення сторінки не було undefined
  form.elements.email.value = formData.email;
  form.elements.message.value = formData.message;
}

// 2 - Делегування: слухаємо подію input на всій формі,
// а не на кожному полі окремо
form.addEventListener('input', onInputChange);

function onInputChange(event) {
  const { name, value } = event.target;

  // Прибираємо пробіли по краях перед збереженням
  formData[name] = value.trim();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
}

// 4 - Обробка сабміту форми
form.addEventListener('submit', onFormSubmit);

function onFormSubmit(event) {
  event.preventDefault();

  // Перевірка, що обидва поля заповнені
  if (!formData.email || !formData.message) {
    alert('Fill please all fields');
    return;
  }

  // Виводимо в консоль актуальний об'єкт з даними форми
  console.log(formData);

  // Очищення форми
  form.reset();

  // Очищення локального стану та сховища
  formData = {
    email: '',
    message: '',
  };
  localStorage.removeItem(STORAGE_KEY);
}
