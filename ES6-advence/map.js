const numbers = [12, 13, 14, 15, 16, 17, 18]

// const double = []
// // for (const num of numbers) {
// //     const result = num * 2;
// //     double.push(result)
// // }
// // console.log(double)

// const result = num => num * 2;
// console.log(numbers.map(result))

const double = numbers.map(x => x * 2)
const filter = numbers.filter(x => x > 15)
const find = numbers.find(num => num % 2 === 0) //first find
console.log(find)

