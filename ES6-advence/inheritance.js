class Animal{
     constructor(name, age){
        this.name = name;
        this.age = age
    }
     eat(){
        console.log(`${this.name} is eating)`)
    }
}


class dog extends Animal{
    constructor(name, age){
        super(name ,age)
    }
   
}
const dog1 = new dog('poshi', 21)
dog1.eat()


class cat extends Animal{
    constructor(name, age){
        super(name, age)
    }
}
const cat1 = new dog('tushi', 21)
cat1.eat()


class rat extends Animal {
    constructor(name, age){
       super(name, age)
    }

}
const rat1 = new dog('r', 21)
rat1.eat()


class bird extends Animal{
    constructor(name, age){
       super (name, age)
    }
}
const bird1 = new dog('myna', 21)
bird1.eat()
