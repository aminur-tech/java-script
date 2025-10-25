const saveToLocalStorage = () => {
    const name = document.getElementById("name").value;
    const id = document.getElementById("id").value;
    
    // localStorage.setItem(name, id)
    const item ={name, id}
    localStorage.setItem(id,JSON.stringify(item))
}

const getItem = localStorage.getItem(1233)
console.log(JSON.parse(getItem
    
) )