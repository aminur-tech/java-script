function sumOfNumbers(numbers){
    let sum = 0;
    for(const num of numbers){
        sum = sum + num;  
    }
    return sum;

}
 const total = sumOfNumbers([12,34,56,36,57])
//  console.log(total)
 

//  even numbers
function isEven(price){
    for(const pri of price){
        if(pri % 2 === 0){
            // console.log(pri)
        }
    }
}
isEven([2,4,5,6,8,7]);


//sum event numbers
function isEvenSum(numbers){
    let sum = 0;
    for(const num of numbers){
        if(num % 2 === 0 ){
            sum = sum + num;
            // console.log(num)
        }
    }
    return sum
    
}
const totalEven = isEvenSum([1,2,3,4,5,6,7,8]);
console.log(totalEven)
