let a = true;
a='John';
//a = ''
//let nicName = a ? a : 'Anonimous';
let nicName = a || 'Anonimous' ; // Если первый аргумент true то второй не имеет смысла рассматривать
console.log(nicName);

console.log ('=================');
greeting();

function greeting(name = 'Anonumous'){
    //name = name || 'Anonimous';
    //name = name ?? 'Anonimous'; // только с NaV и Undefined
    console.log(`Hello ${name}`);
}