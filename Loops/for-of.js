const fruits = ['Orange', 'mango', 'watermelon','banana']
for(const fruit of fruits){
    console.log(fruit)
    console.log("I will eat")
}


// sum 1-100
// increment
let sum=0;
for(let i=1;  i<=100; i++){
    sum = sum+i;
    console.log(i)
}
console.log("total number is:", sum)

// decrements
let s=0;
for(let n=100;  n>=1; n--){
    s = s+n;
    console.log(n)
}
console.log("total number is:", s)



// break
for (x=1; x<=30; x++){
    console.log(x)
    if(x>=10){
        break
    }
  
}