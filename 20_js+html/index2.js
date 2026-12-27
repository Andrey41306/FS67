//const message = document.querySelector('#message');
const button = document.querySelector('#change-button');
function changeMessage(){
    button.textContent = "The button was clicked";
}
button.addEventListener('click',changeMessage);