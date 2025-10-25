function even(str){
    const size = str.length
    console.log(str , size)

    if(size % 2 === 0){
        console.log('even size')
        return true;
    }
    else{
        console.log('odd size')
        return false
    } 
}
even('Iam a hero')
even('iam a nurch')


function double(num1, num2){
    if(num1 === true){
        const result = num2 * 2;
        return result;
    }
    else{
        const result = num2 * 3;
        return result;
    }
}
console.log(double(5 , true))
console.log(double(5 , false))