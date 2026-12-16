//  обработка результатов контрольной *
// Дан массив баллов 
// const scores = [78, 45, 90, 67, 45, 100, 39];
const scores = [78, 45, 90, 67, 45, 100, 39, 39];
// Написать функции, которые:
//     • оставляют только баллы от 60 и выше;
//     • удаляют повторы;
//     • сортируют результат по убыванию;
//     • находят минимальный и максимальный баллы;
//     • считают среднее значение;
//     • проверяют с помощью some и every, есть ли неудовлетворительный балл 
//      и все ли результаты находятся в диапазоне от 0 до 100.

console.log('Баллы от 60 и выше:', filterGreater59(scores));
console.log('Баллы без повторов:', clearDublicate(scores));
console.log('Сортировка по убыванию:', sortDown(scores));
console.log('Минимальный и макчимальный баллы:', getMinMax(scores));
console.log('Среднее значение:', getAverage(scores));
console.log('Неудовлетворительные результаты:', checkNotPass(scores));
console.log('Результаты в диапазоне 0...100:', checkRange(scores));




function filterGreater59(scores) {
    return scores.filter(score => score >= 60);

}

function clearDublicate(scores){
        
    return scores.filter((value,index,arr) => arr.indexOf(value) === index); 
    // const res = scores.filter(function (value,index,arr ){ 
    //     return arr.indexOf(value) === index; // первое вхождение?
    //     });
    // return (res);

}



function sortDown(scores){
    return scores.sort((a,b) => b - a);


}

function getMinMax(scores){
    return [Math.min(...scores), Math.max(...scores)];

}

function getAverage(scores){
    const sum = scores.reduce((acc, score) => acc+score);
    return sum / scores.length;
}

function checkNotPass(scores){
    return scores.filter(score => score < 60);

}

function checkRange(scores){
    const minMax = getMinMax(scores);
    if ((minMax[0] < 0) || minMax[1]>100) return 'No';
    else return 'Yes';

}

