`use strict`;

const categoriesList = document.querySelectorAll(".item");

console.log(`Number of categories: ${categoriesList.length}`);

categoriesList.forEach((category) => {
  const title = category.firstElementChild.textContent;
  const itemsCount = category.lastElementChild.children.length;

  console.log(`Category: ${title}`);
  console.log(`Elements: ${itemsCount}`);
});
