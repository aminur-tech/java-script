/**
 * 100 pace 100tk
 * 101-200 pace 90tk
 * above 200 pace 70tk
 */
function isDiscount(quantity){
    if(quantity <= 100){
        return quantity*100
    }
     else if(quantity <= 200){
        return quantity*90;
     }
     else{
        return quantity*70;
     }
}
const discount = isDiscount(201);
console.log(discount);


/**
 * layer discount
 * 100  pace 100tk
 * 101-200 pace 90tk
 * above 200 pace 70tk
 */
function layerDiscount(quantity){
    const first100price =100;
    const second100price = 90;
    const above200price = 70;
    if(quantity <= 100){
        return quantity * 100;
    }
    else if(quantity <= 200){
        const first100Total = 100 * first100price;
        const remainingQuatity = quantity - 100;
        const remainingTotal = remainingQuatity * second100price;
        const total = first100Total + remainingTotal
        return total;
    }
    else{
        const first100Total = 100 * first100price;
        const second100Total = 100 * second100price;
        const remainingQuatity = quantity - 200;
        const remainingTotal = remainingQuatity * above200price;
        const total = first100Total + second100Total + remainingTotal
        return total;
    }

}
const total = layerDiscount(101)
console.log(total);