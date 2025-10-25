const today = new Date()
console.log(today);

const date = new Date('2091-10-19')

console.log(date.getMonth());
console.log(date.getDate());

const specificDate = new Date(2091, 0, 26)
console.log(specificDate.toLocaleString('en-GB'))