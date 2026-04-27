// 1. Formu ve depolama anahtarını tanımla
const form = document.querySelector('.feedback-form');
const localStorageKey = "feedback-form-state";

// 2. Sayfa yüklendiğinde depodaki verileri kontrol et ve formu doldur
const savedData = JSON.parse(localStorage.getItem(localStorageKey));

if (savedData) {
  form.elements.email.value = savedData.email ?? "";
  form.elements.message.value = savedData.message ?? "";
}

// 3. Input olayını dinleyerek verileri kaydet (Delegasyon kullanımı)
form.addEventListener('input', (event) => {
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  
  const formData = { email, message };
  localStorage.setItem(localStorageKey, JSON.stringify(formData));
});

// 4. Submit olayını yönet
form.addEventListener('submit', (event) => {
  event.preventDefault(); // Sayfanın yenilenmesini engelle

  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  // Her iki alanın dolu olup olmadığını kontrol et
  if (email === "" || message === "") {
    alert("All form fields must be filled in");
    return;
  }

  // Verileri konsola yazdır
  console.log({ email, message });

  // Temizlik işlemleri
  localStorage.removeItem(localStorageKey);
  form.reset();
});