// max
const sani = 32;
const joni = 20;
const star = 30;

if(sani > joni && sani > star){
    console.log('sani is boss',sani)
}
else if (joni > sani && joni > star){
    console.log('joni is boss', joni)
}
else(
    console.log('star is boss',star)
)

// max
function isMax(a,b,c){
    if(a > b && a > c){
        return a;
    }
    else if(b > c && b > a){
        return b;   
     }
     return c ;

}
const max = isMax(12, 200, 32)
console.log(max)

// min
const min1 = Math.min(12, 34, 50, 30)
console.log(min1)


// min array
const num = [12, 45, 66, 45, 50,80];

function isMin (numbers){
    let Min = numbers[0];
    for(const number of numbers){
        if(number < Min){
          Min = number;
        }
    }
    return Min;

}
const min = isMin(num)
console.log(min)



// 
const mobile = [
    {name : 'oppo', price : 20000, cammera : '12mp'},
    {name : 'walton', price : 12000, cammera : '12mp'},
    {name : 'HTC', price : 27000, cammera : '12mp'},
    {name : 'Iphine', price : 200000, cammera : '12mp'},
    {name : 'sumsung', price : 18000, cammera : '12mp'},
    {name : 'Vivo', price : 21000, cammera : '12mp'}
]

function isMin(numbers){
    let min = numbers[0];
    for(const number of numbers){
        if(number.price < min.price){
            min = number;
        }
    }
    return min;

}
const price = isMin(mobile);
console.log(price);