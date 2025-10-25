function makeYellow(){
    document.body.style.backgroundColor = 'yellow'
}

function makeRed(){
    document.body.style.backgroundColor = 'red'

}

// third system
const makeBlue = document.getElementById('btn-make-blue')
makeBlue.onclick = function make(){
    document.body.style.backgroundColor = 'blue'
}

// option 4 recommend
document.getElementById('btn-make-green').addEventListener('click', function (){
    document.body.style.backgroundColor ='green'
})