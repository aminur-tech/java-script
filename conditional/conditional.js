//  shit+\ ==   ||
 const price = 5000;

 if (price <= 3000){
    const discount =price* 10/100; //10% discount
    const payment = price-discount;
    console.log(payment)
 }
 else if(price > 2500){
    const discount=price*5/100;
    const payment =price-discount;
    console.log(payment)
 }
 else{
    console.log(price)
 }