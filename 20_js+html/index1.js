//const msg = document.getElementById('message');
//const message = document.querySelector('#message');
//const div = document.querySelector('div');
const output = document.getElementById('output');

//message.textContent = 'QQ'
//msg.textContent = "New Text"
//const catalog = document.querySelector('#catalog');
const catalogItems = document.querySelectorAll('#catalog .item');
const lines=[];

for (const i of catalogItems){
    console.log(i);
    lines.push(i.textContent);
}

output.innerHTML = '<strong>saved</strong>';
//output.textContent = lines.join(" - ");

    
