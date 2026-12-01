// const greeting = function (name) {
//     return `Hello ${name}`
// }

const greeting = name => `Hello ${name}`;

console.log(greeting('John')); // let name = 'John'
console.log(greeting);
const fn = greeting;
console.log(fn('Peter')); // let name = 'Peter'
console.log(fn);
console.log(typeof greeting);
console.log(typeof fn);
console.log('==========');
let res = pow2(4)
console.log(res);
res = factorial(5);
console.log(res);
const fn1 = factorial;
console.log(fn1);
res = fn1(4);
console.log(res);
console.log('=== universal function ===');
res = universalFunction(5, factorial, pow2); // let fn1 = factorial, let fn2 = pow2
console.log(res);
res = universalFunction(-4, factorial, pow2);  // let fn1 = factorial, let fn2 = pow2
console.log(res);
res = universalFunction(3, a => a ** 3, a => a ** 2); // let fn1 = function(a){return a **3}, let fn2 = function(a){return a * 2}
console.log(res);
res = universalFunction(2, 'pow3', 'pow2');
console.log(res);



// fn1, fn2 - callback functions
function universalFunction(a, fn1, fn2) {
    if (typeof a !== 'number' || typeof fn1 !== 'function' || typeof fn2 !== 'function') {
        return 'Error';
    }
    if (a > 0) {
        return fn1(a);
    } else {
        return fn2(a);
    }
}


function pow2(a) {
    return a * a
}

function factorial(n) {
    let res = 1;
    for (let i = 1; i <= n; i++) {
        res *= i;
    }
    return res;
}

function pow3(a) {
    return a ** 3;
}