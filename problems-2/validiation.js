function multiply (num1, num2){
    if (typeof num1 !== 'number'){
        return 'please provide a number'
    }
    return num1 * num2;
}
const multi = multiply('boss' , 40);
console.log(multi);

/**
 * object
 */
function isObject(a, b){
    if(typeof a !== 'object'){
        return 'please provide object'
    }
    return a.age * b.age;
}
const object = isObject({name : 'aminur', age: 21}, {name: 'rahman', age : 30, });
console.log(object);




/**array
 * 
 */

function product (price){
    if (Array.isArray(price) !== true ){
        return 'please provide array'
    }
    return price;
}

const array = product([ 2,3,4,5,6,4]);
console.log(array);