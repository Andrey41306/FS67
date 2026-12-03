function subtractDiscount(price, discount){
    if (discount >= 1 || discount<0){
        return 'Discount must be betwiin 0 and 1';
    }
    return price - (price * discount);
}


const result1 = subtractDiscount(100, 0.2);
console.log (subtractDiscount(100,-1))


const discountedPrice = subtractDiscount;
console.log(discountedPrice(200,0.15))