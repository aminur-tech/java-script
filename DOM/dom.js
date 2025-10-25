// console.log('hello bangladesh')
        // console.log(document)
        const liConnection =document.getElementsByTagName('li')
        // console.log(liConnection)
        for(const connection of liConnection){
            // console.log(connection)
            // console.log(connection.innerText)
  
        }

        const foods = document.getElementById('getFood')
        foods.innerText = 'mango' //change the code
        // console.log(foods.innerText)
        // console.log(foods)


        const foreign_food = document.getElementsByClassName('foreign')
        // console.log(foreign_food) 
         
        for(const food of foreign_food){
            // console.log(food.innerText)
        }

        const queryElements = document.querySelectorAll('.food .foreign')
        // console.log(queryElements)
        for(const queryElement of queryElements ){
            // console.log(queryElement.innerText);
        }

        const Query = document.querySelector(".food .foreign")
        // console.log(Query.innerText);

        // css access
         const Food = document.getElementById('getFood')
         Food.style.color = 'green'
         Food.style.backgroundColor = 'lightblue'
         Food.style.textAlign = 'center'

         Food.classList.add('bg')
        //  Food.classList.remove('remove')

        //  Food.getAttribute('id')
         Food.getAttribute('class')
        // Food.setAttribute('id')
        //  console.log(Food)
 
        
