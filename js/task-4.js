`use strict`;

const form = document.querySelector(".login-form");

if (form) {
  // Проверяем, существует ли форма
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const { email, password } = event.target.elements;
    const emailVal = email.value.trim();
    const passwordVal = password.value.trim();

    if (emailVal === "" || passwordVal === "") {
      alert("Пожалуйста, заполните все поля формы.");
      return;
    }

    const formData = {
      email: emailVal,
      password: passwordVal,
    };

    console.log("Данные формы:", formData);
    form.reset();
  });
} else {
  console.error("Форма с классом .login-form не найдена.");
}
