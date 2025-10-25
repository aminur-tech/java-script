// const sections = document.getElementsByTagName('section')
const sections = document.querySelectorAll('section')
// for(const section of sections){
// console.log(section)
// section.style.backgroundColor = 'aqua'
// section.style.border = '3px solid green'
// section.style.marginBottom = '5px'
// section.borderRadius = '5px'
// }
// dynamic class
for(const section of sections){
    section.classList.add('section-card') //css class
}








// create a element and set innerText or innerHTML
const newChild = document.createElement('li');
newChild.innerText = 'New born footballer here';

// find the parent where you will add the child
const playerList = document.getElementById('players-list');

// append the child to the parent
playerList.appendChild(newChild)