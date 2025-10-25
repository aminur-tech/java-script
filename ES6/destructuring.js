const numbers = [10, 20, 30, 40];

// Destructure
const [a, b] = numbers;

console.log(a); // 10
console.log(b); // 20


// objects
const user = { name: "Amin", age: 23, country: "BD" };

// Destructure
const { name, age, designation = 'dev' } = user;

console.log(designation); // Amin
console.log(age);  // 23
