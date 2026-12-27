// Задание 1. Покажи введённое имя
// Создайте HTML-страницу, на которой есть
//     • поле ввода имени input;
//     • кнопка Show Name;
//     • пустой абзац для результата.
// В файле app.js
//     1. Найдите все три элемента через document.querySelector().
//     2. При нажатии кнопки прочитайте имя через value.
//     3. Выведите в абзаце приветствие, например Hello, Anna!.
//     4. Если поле пустое, выведите Enter your name..
// Используйте textContent и addEventListener().

const inputItem = document.querySelector('#inputItem');
const button = document.querySelector('#button');
const outputItem = document.querySelector("#outputItem");

function sendStrToOutput(){
    const text = inputItem.value;
    outputItem.textContent = text != null?`Hello, ${text}`:'Enter your nsme.' ;
}

button.addEventListener('click',()=>sendStrToOutput());
