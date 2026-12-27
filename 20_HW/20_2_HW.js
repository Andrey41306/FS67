// Задание 2. Счётчик
// Создайте HTML-страницу со счётчиком.
// На странице должны находиться
//     • заголовок Counter;
//     • абзац с начальным значением 0;
//     • кнопка +;­
//     • кнопка -;
//     • кнопка Reset.
// В файле app.js
//     1. Создайте переменную count с начальным значением 0.
//     2. Найдите абзац и кнопки через document.querySelector().
//     3. При нажатии + увеличивайте count на 1.
//     4. При нажатии - уменьшайте count на 1.
//     5. При нажатии Reset возвращайте count к нулю.
//     6. После каждого нажатия обновляйте текст абзаца через textContent.

const indicator = document.querySelector('#indicator');
const btnInc = document.querySelector('#btnIncrement');
const btnDec = document.querySelector("#btnDecrement");
const btnRes = document.querySelector('#btnReset');
let count = 0;
function countInc (){
    indicator.textContent = ++count;
}
function countDec(){
    indicator.textContent = --count;
}
function countRes(){
    count = 0;
    indicator.textContent = count;
}

btnInc.addEventListener('click', ()=>countInc());
btnDec.addEventListener('click', ()=>countDec());
btnRes.addEventListener('click', ()=>countRes());

// никаких подсказок, шпаргалок, и ии-шек! Все этими  \|/_   _\|/  кривыми ручками!!!