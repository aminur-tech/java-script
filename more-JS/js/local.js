const addNumber = () => {
    const number = Math.ceil(Math.random() * 100)
    console.log(number)
    localStorage.setItem("number", number)
}


const setObject = () =>{
   const customer = {name: 'sani' , age : 30}
   const jsonString =JSON.stringify(customer) // convert string
   const localStorage = localStorage.setItem("customer is" ,jsonString)// set local storage
    const customerDisplay = JSON.parse(localStorage) // display object
   console.log(customerDisplay)
}