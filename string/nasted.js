const college ={
    name:'vnc',
    class:['11','12'],
    event:['science fair', 'bijoy dibos','21 feb'],
    unique:{
        color: 'blue',
        result: {
            gpa : 5,
            merit:'top'
        }
    }
}
college.unique.result.merit= 'top top most'
console.log(college.unique.result.merit)
console.log(college.event[1])

// delete 
delete college.class;
console.log(college)