class Person {
  // constructor method: runs automatically when creating a new object
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  // method
  greet() {
    console.log(`Hi, my name is ${this.name} and I am ${this.age} years old.`);
  }
}

// Create object (instance)
const person1 = new Person("Alice", 25);
person1.greet(); // Hi, my name is Alice and I am 25 years old.
