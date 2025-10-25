const numbers = [1, 3, 4, 5, 10]

// let sum = 0;
// for (const num of numbers) {
//     sum = sum + num;

// }
//  console.log(sum)

const total = numbers.reduce((acc, curr) => acc + curr , 0)
console.log(total)