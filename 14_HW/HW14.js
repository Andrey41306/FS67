console.log(findNumberIndex(["12", "5", "abc", 12, "7.5"], 12));
console.log(findNumberIndex(["12", "5", "abc", 12, "7.5"], 7.5));
console.log(findNumberIndex(["12", "5", "abc", 12, "7.5"], 100));
console.log(findNumberIndex([], 5));
console.log('*******************');
console.log(findMax([4, 15, 2, 99, 8]));
console.log(findMax([-10, -3, -25]));
console.log(findMax([7]));
console.log(findMax([]));
console.log('*******************');
console.log(findMinPositiveIndex([4, 3, 2]));
console.log(findMinPositiveIndex([5, 2, 2, 8]));
console.log(findMinPositiveIndex([-5, 0, 8, 3, 1]));
console.log(findMinPositiveIndex([-2, 0, -4]));
console.log(findMinPositiveIndex([]));

function findNumberIndex(values, target) { //возврат индекса элемента со знач. target
    const len = values.length; //вынесено чтобы не вычислять при каждой итерации
    for (let i = 0; i < len; i++) {
        if ((!isNaN(+values[i])) && (target == values[i])) {
            return i;
        }
    }
    return -1;
}

function findMax(numbers) { // возврат максимального значения
    const len = numbers.length;
    if (!len) return null;
    let maxValue = numbers[0];
    for (let i = 1; i < len; i++) {
        if (maxValue < numbers[i]) {
            maxValue = numbers[i];
        }
    }
    return maxValue;

}


//   ********************************************
//   *                 Ver 1                    *
//   ********************************************


function findMinPositiveIndex(numbers) { //возврат индекса наименьшего положительного значения
    const len = numbers.length;
    let minValue = Infinity;
    for (let i = 0; i < len; i++) {
        if (minValue > numbers[i] && (numbers[i] > 0)) { // считаем что 0 не положительное число
            minValue = numbers[i];
        }
    }
    if (minValue == Infinity) return -1;
    return findNumberIndex(numbers,minValue);

}


//   ********************************************
//   *                 Ver 2                    *
//   ********************************************


// function findMinPositiveIndex(numbers) { //возврат индекса наименьшего положительного значения
//     const len = numbers.length;
//     let minValue = Infinity, resIndex;
//     for (let i = 0; i < len; i++) {
//         if (minValue > numbers[i] && (numbers[i] > 0)) { // считаем что 0 не положительное число
//             minValue = numbers[i];
//             resIndex=i;
//         }
//     }
//     if (minValue == Infinity) return -1;
//     return resIndex;

// }