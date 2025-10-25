function isEven(num){
    if (num%2 === 0){
        return true;
    }
    return false;
}
console.log(isEven(5));
console.log(isEven(24));


// odd
function isOdd (price){
    if(price % 2 == 1){
        return true;
    }
    else{
        return false;
    }
}
console.log(isOdd(42))
console.log(isOdd(3))