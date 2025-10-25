const student = {
    name: "Aminur",
    family: {
        title: 'Gazi',
        // // mother: {
        // //     name: 'sarifa',
        // //     age: 45
        // }
    }
}
const data =student.family.mother?.age //opsonal chain
console.log(data)