document.getElementById('btn-click').addEventListener('click', function(){
    const eventHandler = document.getElementById('event-handler')
    eventHandler.innerText = 'this is even handler'
})


// 
document.getElementById('btn-login')
.addEventListener('click', function(){
    const userInfo = document.getElementById('user-info')
    userInfo.innerText = 'login successfully'
})

// 
document.getElementById('btn-update')
.addEventListener('click', function(){
    const inputText = document.getElementById('input-text')
    // console.log(inputText)
    const name = inputText.value;
    // console.log('name',name)

    const nameP = document.getElementById('name');
    nameP.innerText = name;

    
})