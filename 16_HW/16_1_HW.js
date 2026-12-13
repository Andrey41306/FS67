// обработка чисел
// Дан массив:
const numbers = [12, 7, 18, 5, 10, 3, 20];
// Написать функции, которые возвращают:
//     • новый массив чётных чисел с помощью filter;
//     • новый массив квадратов этих чисел с помощью map;
//     • сумму чётных чисел с помощью reduce.
// Исходный массив должен остаться без изменений.

console.log(getEvenNumbers(numbers));
console.log(getSquareNumbers(numbers));
console.log(getSumEvenNumbers(numbers));

function getEvenNumbers(numbers) {
  return numbers.filter((num) => num % 2 === 0);

  // Длинный путь:
  //   const res = numbers.filter(function (num) {
  //     if (num % 2 === 0) {
  //       return true;
  //     }
  //   });
  //   return res;
}

function getSquareNumbers(numbers) {
  return numbers.map((num) => num ** 2);

  // длинный путь:
  //   const res = numbers.map(function (num) {
  //     return num ** 2;
  //   });
  //   return res;
}

function getSumEvenNumbers(numbers) {
  return numbers.reduce((acc, num) => (num % 2 ? acc : acc + num), 0);
  
  // длинный путь:
  //   const res = numbers.reduce(function (acc, num) {
  //     if (num % 2 === 0) {
  //       acc += num;
  //     }
  //     return acc;
  //   }, 0);
  // return res;
}
