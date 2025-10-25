const numbers = [12, 34,56,34,23,40]
// for(let i = 0; i < numbers.length; i++){
//     const number = numbers[i];
//     console.log(number);
// }

for(const number of numbers){
    // console.log(number);
}

const products =[
    {id : 1, name : 'Xiame phone', price : 12000},
    {id : 2, name : 'walton phone', price : 150000},
    {id : 3, name : 'walton laptop', price : 120000},
    {id : 4, name : 'iphone', price : 120000},
    {id : 5, name : 'vivo Phone', price : 12000},
    {id : 6, name : 'mac book', price : 200000},
    {id : 7, name : 'HP laptop', price : 60000},
    {id : 8, name : 'Itel ', price : 12000},
]

function isPhone(products, search){
    const match = []
    for(const product of products){
        if(product.name.toLowerCase().includes(search.toLowerCase())){
            match.push(product)
        }

    }
    return match;
}
const result = isPhone(products, 'phone')
console.log(result);


