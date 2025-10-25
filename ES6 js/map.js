const num = [1, 2, 3, 4, 5, 6, 7, 8]
// map
console.log(num.map(x => x * 2))

// filter
console.log(num.filter(x => x % 2 === 0))
// find
console.log(num.find(x => x % 2 === 0))


const numbers = [1, 4, 7, 4];
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum); 
