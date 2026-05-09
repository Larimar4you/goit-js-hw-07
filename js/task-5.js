`use strict`;
const body = document.body; 
const spanColorVal = document.querySelector(".color"); 
const btnChangeColor = document.querySelector(".change-color"); 

function getRandomHexColor() { 
  return `#${Math.floor(Math.random() * 16777215) 
    .toString(16) 
    .padStart(6, 0)}`; 
} 

btnChangeColor.addEventListener("click", () => { 
  const randomColor = getRandomHexColor(); 
  body.style.backgroundColor = randomColor; 
  spanColorVal.textContent = randomColor; 
});