const employes = [
    {name : 'Jasmin', designation : 'teacher', salary : 30000},
    {name : 'nila', designation : "Manager", salary : 20000 },
    {name : 'toma', designation : 'banker', salary : 25000},
    {name : 'shamima', designation : 'police', salary : 12000 }
]
console.log(employes[1].designation) // [arrary], {object}


for(const person of employes){
    console.log(person.name + ' : ' + person.salary)
}