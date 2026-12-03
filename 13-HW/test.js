function universalFunction (a, fn1){
	let res=fn1(a);
    return res    
}

function pow2(n){
	return n**2;
}

console.log(universalFunction(2,pow2))
// Вернет 4