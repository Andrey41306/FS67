let arr = [10,20,30,40,50];
let a = arr[0];
let b = arr[1];
console.log(a) //10


let[a1,b1] =arr;
console.log(a1);1//10

let [a2,,c2] = arr;//30


let [a3,b3,...ostatok] = arr; //ostatok = [30,40,50]

let person = {
    firstName: "John",
    lastName: "Dow",
    age: 30
}

// let {firstName,age}=person;
// console.log(firstName, age);

console.log(...arr);
console.log(arr);
let copy = [...arr]
let [f1, ,...f2] = copy;
console.log(f1);
console.log(f2);

let{firstName, ...l2 }=person;
console.log(firstName);
console.log(l2);
 