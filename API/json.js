const person = {
  name: 'Aminur',
  age: 21,
  married: false,
  income: 1
}
// console.log(person)
// json
const personJson = JSON.stringify(person)
// console.log(personJson)

// object
const personObject = JSON.parse(personJson)
// console.log(personObject)


// Example API (returns JSON)
const getJson = () => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())   // Convert response to JSON
    .then(data => {
      // console.log(data);                 // Work with JSON data
    })

}


const load = () => {
  url = "https://jsonplaceholder.typicode.com/posts"
  fetch(url)
    .then(res => res.json())
    .then(data => {
      // console.log(data)
      displayPost(data)
    })
}
const displayPost = (posts) => {
  const postContainer = document.getElementById('post-container')
  postContainer.innerHTML =''

  posts.forEach((post) => {
    const li = document.createElement('li')
    li.innerText = post.title
    postContainer.appendChild(li)

  });
}

