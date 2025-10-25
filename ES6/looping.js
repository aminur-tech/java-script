const employees ={
    name : 'Aminur',
    id : 635828,
    designation : 'dev',
    salary : 40000

}
for(const employee in employees){
    const value = employees[employee]
    console.log(employee, value)

}
