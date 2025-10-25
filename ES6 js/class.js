class person{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    greet(){
        console.log(`this is ${this.name} and ${this.age}`)
    }
    
}
const p1 = new person("Alice", 25);
p1.greet();