`use strict`;

const inputEl = document.querySelector("#name-input");
const outputEl = document.querySelector("#name-output");

inputEl.addEventListener("input", (event) => {
  const userName = event.currentTarget.value.trim();
  if (userName === "") {
    outputEl.textContent = "Anonymous";
  } else {
    outputEl.textContent = userName;
  }
});
