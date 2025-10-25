function isBuy(shirt, pant, shoe){
    const perShirt = 500;
    const perPant = 300;
    const perShoe = 900;

    const totalShirt = shirt * perShirt;
    const totalPant = pant * perPant;
    const totalShoe = shoe * perShoe;

    const totalPrice = totalShirt + totalPant + totalShoe;
    return totalPrice;
}
const aminur = isBuy(1, 1, 1);
const arman = isBuy(2, 1, 1);
console.log(aminur, arman);



// 
const products = [
    {name : 'pant', price : 1200, quantity : 2},
    {name : 'shirt', price : 700, quantity : 3},
    {name : 'sunglass', price : 400, quantity : 1},
    {name : 'pen', price : 10, quantity : 12},
    {name : 'shampoo', price : 200, quantity : 2}
]

function isProduct(products){
    let sum = 0;
    for (const product of products){
        const isQuantity = product.price * product.quantity;
        sum = sum + isQuantity;

    }
    return sum;

}
const sum = isProduct(products);
console.log(sum);