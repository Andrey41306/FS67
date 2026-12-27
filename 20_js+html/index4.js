const list = document.querySelector("#items");
const buttonAdd = document.querySelector("#add-button");
const buttonRemove = document.querySelector("#remove");

function addItem(text) {
    const item = document.createElement("Li");
    item.textContent = text;
    list.append(item);
}

buttonAdd.addEventListener('click', () => addItem(123));

function removeItem() {
    const firstItem = list.firstElementChild;
    if (firstItem != null) {
       firstItem.remove();
    }
}

buttonRemove.addEventListener('click',() => removeItem());

