const handleAddProduct = () => {
    const productEl = document.getElementById('product')
    const quantityEl = document.getElementById('quantity')
    const product = productEl.value
    const quantity = parseInt(quantityEl.value)

    productEl.value = ''
    quantityEl.value = ''

    displayProduct(product, quantity)
    addProductToCart(product, quantity)
}


const getCart = () => {
    let cart = {}

    const cartJson = localStorage.getItem('cart') 
    if (cartJson) {
        cart = JSON.parse(cartJson)
    }
    return cart
}

const addProductToCart = (product, quantity) => {
    const cart = getCart()
    if (cart[product]) {
        cart[product] = cart[product] + quantity
    } else {
        cart[product] = quantity
    }
  
    console.log(cart)
    const jsonCart = JSON.stringify(cart)
    localStorage.setItem('cart', jsonCart) // ✅ save as "cart"
}

const displayProduct = (product, quantity) => {
    const li = document.createElement('li')
    li.innerText = `${product} : ${quantity}`

    const ul = document.getElementById('products-container')
    ul.append(li)
}


// display product from stored local storage
const displayStoreProduct = () =>{
    const cart =getCart();
    for(const product in cart){
        const quantity =cart[product]
        console.log(product)
        displayProduct(product,quantity)
    }
}
displayStoreProduct()
