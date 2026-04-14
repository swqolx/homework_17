//Створити розмітку з кнопкою та текстовим полем. За допомогою JavaScript отримати доступ до кнопки та текстового поля за їх ідентифікаторами 
// та змінити текст на кнопці на значення текстового поля.
 const findButton = document.querySelector('#btn')
const findText = document.querySelector('#txt')
console.log(findText);
console.log(findButton);
findButton.textContent = findText.textContent

//Створити розмітку з заголовком та зображенням. За допомогою JavaScript отримати доступ до зображення та 
// змінити значення атрибута "src" на шлях до іншого зображення.
const findPhoto = document.querySelector("#img")
findPhoto.src = "./img.links/pobrane.jpg"
console.log(findPhoto);

//Створити розмітку з посиланням та зображенням. За допомогою JavaScript отримати доступ до посилання 
// та змінити значення атрибута "href" на нову URL-адресу. Також отримати доступ до зображення та додати новий атрибут "alt" з описом зображення.

const findLink = document.querySelector(".link")
const findImg = document.querySelector(".img")
findLink.href = "https://www.youtube.com/"
findImg.setAttribute("alt","Chill dog")
console.log(findButton);

//Створити розмітку зі списком елементів. За допомогою JavaScript отримати доступ до першого елемента списку та змінити його вміст на новий текст.
const findList = document.querySelector("#list")
const findLi = findList.querySelector("li")
findLi.textContent = "main"
console.log(findList);
