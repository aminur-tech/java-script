// Take four parameters. Multiply the four numbers and then return the result
function Multiply(a,b,c,d){
    const multiply = a*b*c*d;
    // console.log(multiply)
}
Multiply(1,2,3,4)


// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.
function isNumber(num){
    if(num % 2 === 1){
        const odd = num*2;
        // console.log(odd)
    }
    else{
        const even = num / 2
        // console.log(even)
    }

}
isNumber(12);
isNumber(7);



// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.
function make_avg(numbers , size ){
    let sum = 0;
    for(const num of numbers){
        sum = sum + num;
    }

    let average = sum /size
    return average.toFixed(2);


}
const num = [12, 3,5,18,2,8]
const arr = num.length
const integers= make_avg(num , arr)
console.log(integers)


// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.

function count_zero (str) {
   return str.length

}
console.log(count_zero('Binary string is a string which is consist of only 0 and 1'))