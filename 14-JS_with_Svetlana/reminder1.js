// == ===
//console.log(5 === 5);
//console.log(5 == 5);
//console.log(5 === "5");
//console.log(5 == "5");
//console.log(true === "5");
// console.log(true == "5");
// console.log(true == "1");
// console.log(true == " ");//Number(true) == Number(" ")
// console.log(Number(" "));
// console.log(Boolean(" "));
// console.log(Boolean(""));
// console.log(" " == true);
// console.log("1" == true);

console.log(null == undefined);
console.log(null == 0);
console.log([] == 0);
console.log(Number([]));
console.log(Number(null));
console.log(Number(undefined));
console.log(Number(NaN));
console.log(Number("sfsf"));
/*console.log(null === null);
console.log(null == null);
console.log(undefined === undefined);
console.log(undefined == undefined);
console.log(NaN === NaN);
console.log(NaN == NaN);
console.log(Number.isNaN(12234));
console.log(Number.isNaN("12234"));
console.log(Number.isNaN("asfdfa"));
console.log(isNaN("asfdfa"));
console.log(isNaN(Number("asfdfa")));

console.log(Number.isFinite(1000));
console.log(Number.isFinite("1000"));
console.log(isNaN(Infinity));
console.log(Number.isNaN("122.34"));
console.log(Number.isFinite(1000.));
console.log(Number.isFinite(1 / 0));
console.log(Number.isFinite(-1 / 0));
console.log(-1 / 0);
console.log(-Infinity == Infinity);

function sum(a, b) {
    return a + b;
}

const my_sum = sum
console.log(my_sum)
console.log(my_sum(10, 15))

console.log(typeof my_sum);
console.log(typeof sum);
console.log([1, 2] === [1, 2]);
let arr1 = [1, 2]
const arr2 = arr1
console.log(arr1 === arr2);
console.log(typeof arr1);
console.log(typeof arr2);
arr1[0] = 1000;
console.log(arr2);
const arr3 = [...arr2];
console.log(arr3);
console.log(arr3 === arr2);
arr2[1] = 1000;
console.log(arr1);
console.log(arr3);

const arr4 = [[1, 2], [2, 3]]// [ссылка на первый массив, ссылка на второй массив]
const arr5 = [...arr4]// создается новая ссылка на новый массив, но в нее
//записываем ссылки старые ссылка на первый массив, ссылка на второй массив


console.log(arr5);
arr4[1][0] = 1000;
console.log(arr5);
arr4[2] = [4, 5]
console.log(arr4);
console.log(arr5);

// параметр - переменная внутри определения функции
// аргумент - конкретное значение, передаваемое при вызове функции

function double(number) {
    return number * 2;
}

const res = double(5);
console.log(res);

// const numbers1 = [1, 2, 3]
// numbers1[0] = 10
// console.log(numbers1);
// numbers1.push(19)
// console.log(numbers1);
// numbers1 = [50, 59]

let numbers1 = [1, 2, 3]
numbers1[0] = 10
console.log(numbers1);
numbers1.push(19)
console.log(numbers1);
numbers1 = [50, 59]
console.log(numbers1);
let a = 10;
const cond = a > 10;
while (cond) {
    console.log("while")
    a++
}
do {
    console.log("do while")
    // a+=1
    console.log(a)
} while (a > 10)

// for (let i = 0; i < 10; i++) {
//     console.log(i);
// }

for (let i = 3; i < 10; i += 3) {
    console.log(i);
}

for (const value of [10, 20, 30]) {
    console.log(value)
}

const user = {name: "Name1", age: 25}
for (const value in user) {
    console.log(value)
    console.log(user[value]);
}
    */