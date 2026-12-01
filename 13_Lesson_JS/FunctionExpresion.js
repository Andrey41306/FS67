const greeting = function(name){
    return `Hello ${name}`
}

console.log(greeting('jon'));
console.log(greeting);
const fn = greeting;
console.log(fn('Peter'));
console.log(typeof fn);
console.log('==============');
let res = pow2(4);
console.log(res);
const fn1=factorial;
res = fn1(5);
console.log(res);
console.log('==============')
res = universalFunction(5, factorial, pow2);
console.log(res);
res = universalFunction(-4, factorial, pow2);
console.log(res)
res = universalFunction(3, pow3, pow2);
console.log(res)
res = universalFunction(3, function(a){return a**3}, function(a){return a**2});
console.log(res)
res = universalFunction(3, a=>a**3, a=>a**2);
console.log(res)


const greeting1 = (name) =>'Hello $(name)';

function universalFunction(a, fn1, fn2){
    if (a>0) {
        return fn1(a);
    }else{
        return fn2(a);
    }
}

function pow2(a){
    return a*a;
}

function factorial(n) {
    let res=1,i=1;
    for (i;i<=n;i++){
        res *= i
    }
    return res;

}

function pow3(n){
    return n**3;
} 