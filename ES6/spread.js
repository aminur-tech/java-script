const numbers = [12,34,12,45,34,65,32,56,46,157]
// const number = (12,43,54,32,53)
const max = Math.max(...numbers)
// console.log(max)


const first = [1,2,3,4,5]
const second =[...first]
second.push(6);
// console.log(first)
// console.log(second)

const shirtPrice = [1200 , 12000, 3000]
const panPrice = [1300 ,1233]
const all = [...shirtPrice, 123, ...panPrice]
// console.log(all)

const students ={ name : 'aminur', age : 21}
const id ={...students, id : 635828}
console.log(id)