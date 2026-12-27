const fieldAddItem = document.querySelector('#field-item');
const btnAddItem = document.querySelector('#add-item');
const btnRemoveFirst = document.querySelector('#remove-first');
const btnClearList = document.querySelector('#clear-list');
const list = document.querySelector('ul');
const quantity = document.querySelector('#qnt');
const message = document.querySelector('#msg');


function updateCount() {
    quantity.textContent = `Items: ${list.children.length}`;
}


function addItem() {
    const strItem = fieldAddItem.value.trim();
    if (strItem != '') {
        const div = document.createElement('div');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        const item = document.createElement("span");
        item.textContent = strItem;
        const btnDelLine = document.createElement("button");
        btnDelLine.textContent = 'Remove';
        list.append(div);
        div.append(checkbox, ' ', item, ' ', btnDelLine);
        fieldAddItem.value = '';
        updateCount();
        message.textContent = '';
        btnDelLine.addEventListener('click',()=>{
            btnDelLine.closest('div').remove();
            updateCount();
        })
    } else {
        message.textContent = 'Enter an item name.';
    }

}



function removeFirstItem() {
    if (list.children.length) {
        list.firstElementChild.remove();
        updateCount();
        message.textContent = '';
    } else {
        message.textContent = 'The list is empty.';
    }


}

function clearList() {
    
    list.replaceChildren();
    updateCount();
}



btnAddItem.addEventListener('click', () => addItem());
btnRemoveFirst.addEventListener('click', () => removeFirstItem());
btnClearList.addEventListener('click', () => clearList());
