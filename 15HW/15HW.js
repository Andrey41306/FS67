runSportloto();


function getRandonNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}


function getSportlotoNumbers(count, min, max) {
    // создает массив чисел от мин до макс без повторов
    // сортирует по убыванию, возвращает массив 


    // -------- проверка на существование розыгрша, спортлото так спортлото! ------
    const rozygrysh = [[2, 10], [4, 20], [5, 36], [5, 50], [6, 45], [7, 49]];
    let flagCheck = 0;
    for (const k in rozygrysh) {
        if ((count === rozygrysh[k][0]) && (max === (rozygrysh[k][1])) && (min===1)) {
            flagCheck = 1;
            break;
        }
    }
    if (!flagCheck) throw ('Неверные параметры функции, такого розыгрыша не существует');

    //------------------- генерация шаров -------------------------------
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

    //-------------------- сортировка ------------------------------------
    numbers.sort(function (a, b) {
        return b - a;               // Направление сортировки:  если меньше нуля, то b с начавла 
    });
    return numbers;
}

function Statistic(numbers) {
    // возвращает минимальное и максимальное число
    // среднее арифмитическое округлить до десятых
    // количество четных и нечетных чисел
    let stat = numbers.reduce(function (res, num) {
        res.sum += num;
        num % 2 === 0 ? res.cht++ : res.ncht++;
        return res;
    }, { sum: 0, cht: 0, ncht: 0 })
    stat.numbers = numbers;
    stat.average = Number((stat.sum / numbers.length).toFixed(1));
    delete stat.sum;
    stat.min = Math.min(...numbers);
    stat.max = Math.max(...numbers);
    return stat
}

function formatStatistic(statistic) {
    // название показателя и значение на новой строке
    return (`Numbers: ${statistic.numbers} \nMinimum: ${statistic.min} \nMaximum: ${statistic.max} \nAverage: ${statistic.average} \nEven   : ${statistic.cht} \nOdd    : ${statistic.ncht}`)
}

function runSportloto() {

    //const numbers = [5,2,8,1,4]; //массив для проверки
    const numbers = getSportlotoNumbers(5, 1, 36);
    
    const statistic = (Statistic(numbers));
    
    const msg = formatStatistic(statistic);
    if(typeof alert === "function"){
        alert(msg);
    }else{
        console.log(msg);
    }
    
    
    
}

