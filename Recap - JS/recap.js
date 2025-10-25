/**
 * spread operator(...)
 * function
 * array
 * array of objects used(map,forEach, filter, find)
 * array destructuring and object destructuring
 * JSON
 * truthy and false
 * ternary operator
 */

// spread operator
const numbers = [1, 2, 3, 4, 5, 6, 7]
const nowNumbers = [...numbers, 12, 13]
// console.log(nowNumbers)


// function
function add(a, b) {
    const add = a + b;
    // console.log(add)
    return add;
}
const Addition = add(12, 13)
// console.log(Addition)


// arrow function 
const additions = (a, b) => a + b
const addition = add(12, 6)
// console.log(addition)


// Array
const friends = ['akr', 'bkr', 'ckr', 'dkr']
// console.log(friends[0])
/**
 * push()==> last element add
 * pop()==> last element remove
 * unshift()==> first element add
 * shift()==> first element remove
 */
friends.push('fkr')
friends.pop()
friends.unshift('boss')
friends.shift()
// console.log(friends)



const products = [
    { name: 'mobile', brand: 'apple', price: 100000 },
    { name: 'laptop', brand: 'hp', price: 60000 },
    { name: 'desktop', brand: 'Lanavo', price: 60000 },
    { name: 'tablate', brand: 'apple', price: 200000 },
    { name: 'mobile', brand: 'apple', price: 120000 },
]

// map 
const result = products.map(product => product.brand)
// console.log(result)

// forEach without return 
// products.forEach(element => e //console.log(element.brand)
// // document.getElementById() 
// );


// filter condition related work 
const res = products.filter(product => product.price >= 60000)
// console.log(res)


// find 
const res1 = products.find(product => product.price === 60000)

// console.log(res1)



// array destructuring
const friends1 = ['arman', 'beauty', 'nila']
const [name1, name2, name3] = friends1
// console.log(name1)


// Object destructuring 
const person = {
    name: 'aminur',
    age: 21,
    profession: 'web dev'
}

const { name, age, profession } = person
// console.log(name)




// json
const object = {
    name: 'aminur',
    age: 21,
    family: {
        fatherName: 'Koucer Gazi',
        motherName: 'Sarifa Khatun',
    }
}
const jsonData = JSON.stringify(object) //convert json data
const painData = JSON.parse(jsonData) //convert pain data
// console.log(painData)

const keys = Object.keys(object)
const value = Object.values(object)
// console.log(keys,value)





// used spread operator
const productsData = [
    { name: 'mobile', brand: 'apple', price: 100000 },
    { name: 'laptop', brand: 'hp', price: 60000 },
    { name: 'desktop', brand: 'Lanavo', price: 60000 },
    { name: 'tablate', brand: 'apple', price: 200000 },
    { name: 'mobile', brand: 'apple', price: 120000 },
]

const newProduct = {
    name: 'mobile',
    brand: 'Xiaomi',
    price: 12000
}

const newProductData = [...productsData, newProduct]
// console.log(newProductData)


// remove spacial brand
const removeBrand = productsData.filter(p => p.brand !== 'apple')
// console.log(removeBrand)

const addedData = [...removeBrand, newProduct]
// console.log(addedData)




/**
 * truthy value => others value
 * falsely value =>0, "", -0 
 */
const test = -10
// if(test){
//     console.log('its truthy value')
// }
// else{
//     console.log('its falsely value')
// }

// shorts ternary operator
// test ? console.log('its truthy value'): console.log('its falsely value');


// ternary operator
const num = 0;
const r = (num >= 10 && num <= 30) ? true : false;
// console.log(r)


const isActive = true;
// const showUser = () => console.log('active user')
// const hideUser = () => console.log('hide user')

// // isActive ? showUser() : hideUser();
// // isActive && showUser()
// isActive || hideUser()






















