const form = document.querySelector('.feedback-form');
const localStorageKey = "feedback-form-state";

const savedData = JSON.parse(localStorage.getItem(localStorageKey));

if (savedData) {
  form.elements.email.value = savedData.email ?? "";
  form.elements.message.value = savedData.message ?? "";
}

form.addEventListener('input', (event) => {
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  
  const formData = { email, message };
  localStorage.setItem(localStorageKey, JSON.stringify(formData));
});

form.addEventListener('submit', (event) => {
  event.preventDefault(); // Sayfanın yenilenmesini engelle

  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  if (email === "" || message === "") {
    alert("All form fields must be filled in");
    return;
  }

  console.log({ email, message });

  localStorage.removeItem(localStorageKey);
  form.reset();
});