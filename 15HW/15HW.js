runSportloto();


function getRandonNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}


function getSportlotoNumbers(count, min, max) {
    // создает массив чисел от мин до макс без повторов
    // сортирует по убыванию, возвращает массив 
    const numbers = []
    let i = 0, number;
    while (i < count) {
        number = getRandonNumber(min, max);
        if (numbers.includes(number)) {
            continue;
        }
        numbers.push(number);
        i++
    }
    numbers.sort(function (a, b) {  //сортировка через итерации, sort решает сам сколько нужно
        return b - a;               // Направление сорторовки:  если меньше нуля, то b с начавла 
    });
    return numbers;
}
res = {};

function Statistic(numbers) {
    // возвращает минимальное и максимальное число
    // среднее арифмитическое округлить до десятых
    // количество четных и нечетных чисел
    let stat = numbers.reduce(function (res, num) {
        res.min = Math.min(...numbers);
        res.max = Math.max(...numbers);
        res.sum += num;
        num % 2 == 0 ? res.cht++ : res.ncht++;
        return res;
    }, { average: 0, sum: 0, cht: 0, ncht: 0 })
    stat.average = Number((stat.sum / numbers.length).toFixed(1)); //
    delete stat.sum;
    return stat
}

function formatStatistic(statistic) {
    // название показателя и значение на новой строке
    return (`Numbers: ${numbers} \nMinimum: ${statistic.min} \nMaximum: ${statistic.max} \nAverage: ${statistic.average} \nEven   : ${statistic.cht} \nOdd    : ${statistic.ncht}`)
}

function runSportloto() {

    //numbers = [5,2,8,1,4]; //массив для проверки
    numbers = getSportlotoNumbers(5, 1, 36);

    statistic = (Statistic(numbers));
    try{
        alert(formatStatistic(statistic)); 
    } catch{
        console.log(formatStatistic(statistic));
    }
}

