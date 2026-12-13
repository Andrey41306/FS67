// отчёт по температурам за несколько недель **
// Даны вложенные массивы, где каждый внутренний массив содержит измерения за одну неделю:
const temperatures = [
    [17, 20, 24, 26, 19],
    [15, 28, 31, 18, 22],
    [21, 23, 27, 30, 16]
];
// Создать программу, которая:
//     • проверяет, что все значения — числа;
//     • объединяет измерения в один массив;
//     • считает минимум, максимум и среднюю температуру;
//     • выбирает дни с температурой от 25 градусов;
//     • находит первое значение выше 30;
//     • считает среднюю температуру для каждой недели;
//     • сортирует копию всех измерений по убыванию;
//     • собирает текстовый отчёт с помощью map и join.
// Здесь можно использовать every, flat, reduce, filter, find, map, sort и компаратор. 


const res ={};
const flatTemperatures = temperatures.flat();
//--------------------проверка на числа--------------------------
if (!flatTemperatures.every(item=>typeof(item)==='number')) {console.log('not all numbers'); return;}

//-------------------min,max/avg--------------------------------
res.min = Math.min(...flatTemperatures);
res.max = Math.max(...flatTemperatures);
const sum = flatTemperatures.reduce((acc, item) => acc + item,0);
res.avg = sum / flatTemperatures.length;

//-------------дни с температурой от 25 градусов-------------------
res.daysAbove25 = []; //[[номер_недели, день],.......]
for (let w = 0; w < temperatures.length; w++){
    for (let d = 0; d < temperatures[w].length; d++){
        if (temperatures[w][d]>=25){
            res.daysAbove25.push([w+1,d+1]);
        }
    }
}
//--------------первое значение выше 30-------------------
res.firstAbove30 = []; //[номер_недели, день]
start: for (let w = 0; w < temperatures.length; w++){
    for (let d = 0; d < temperatures[w].length; d++){
        if (temperatures[w][d]>=30){
            res.firstAbove30.push([w+1,d+1]); //вложил для адекватного преобразования в текст
            break start;
        }
    }
}

//-------------средняя температура по неделям------------
res.avgTemperatures = temperatures.map(week => week.reduce((sum, day) => sum + day, 0) / week.length);

//-------------------сортировка массива--------------------
res.sortedArray = flatTemperatures.sort((a,b)=>(b-a));

//------------текстовый отчёт с помощью map и join---------
let resTxt = '',val='';
for (k in res){   //map не получается
    if (typeof(res[k])==='object'){
        val = res[k].join('  ');
    }else{
        val = res[k];}
    resTxt += `${k}: ${val} \n`;
}
console.log('--------------------------')
console.log(temperatures.join('\n'));
console.log('--------------------------')
console.log (resTxt);

