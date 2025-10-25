//slice 
const friends = 'arman'
console.log(friends.slice(1,4))

//split
const school = 'Dhuliapur High School'
console.log(school.split(' '))


const first_name ='Aminur'
const last_name="Rahman"
// const full_name=first_name+' '+ last_name
const full_name=first_name.concat(' ').concat(last_name)
console.log(full_name)


// join
const realfriends=[ 'arman', 'mehedi','sadik','tamarna']
console.log(realfriends.join('|'))