function domath(price1, price2){
    const add = price1 + price2;
    const diff = price1 - price2;
    const multiply = add * diff;
    const result = multiply /2
    return result;
}
const solution = domath(6,5)
console.log(solution)