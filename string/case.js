const school="Dhuliapur High School" //mish case
console.log(school.toUpperCase());//to uppercase
console.log(school.toLowerCase())// to lowercase



// using tolowercase
const subject ="physics"
const book ="Physics"

if(subject.toLowerCase === book.toLowerCase){
    console.log("you are good student")     
}
else{
    console.log('you are bad student')
}


//trim---> space thakla
const student="science"
const teacher=" science"
if(student.trim === teacher.trim){
    console.log('best of luck')
}
else{
    console.log('bad luck')
}