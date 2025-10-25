const employee ={
    name : 'Aminur',
    id : 635828,
    designation : 'dev',
    salary : 40000

}
Object.freeze(employee)

delete employee.designation
employee.id = 21626
employee.location = 'bangladesh'

console.log(employee)