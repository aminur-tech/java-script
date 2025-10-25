/***

Free Drinks
    - Burger more than 500tk: free Coke
    - Else Coke: 30tk
*/
var burger = "700TK";
if (burger >= "500TK"){
    console.log("free coke")
}
else{
    console.log("coke 30TK")
}



/*** 

BMI Calculator and Health Category

Create a JavaScript program that calculates the Body Mass Index (BMI) and assigns a health category based on the BMI value. Use //nested if-else    statements to determine the health category.

    - Calculate BMI using the formula: BMI = weight (kg) / (height (m))^2
    - BMI < 18.5, you are underweight.
    - BMI >= 18.5 and BMI <=24.9, you are normal.
    - BMI >=25 and BMI <= 29.9, you are overweight.
    - Otherwise, you are obese.

*/

var weight = 70;
var height = 1.82;
var bmi = weight / (height*height);

console.log( "your bmi is :" +bmi.toFixed(2))

if(bmi < 18.5){
    console.log("you are underweight.")
}
else{
    if(bmi >= 18.5 && bmi <=24.9)
        console.log('you are normal.')
    else{
        if(bmi >=25 && bmi <=29.9)
            console.log(" you are overweight.")  
    }
}


/***

Grade Calculator

Create a simple JavaScript program that takes a student's score as input and returns their corresponding grade based on the following grading scale:

    A: 90-100
    B: 80-89
    C: 70-79
    D: 60-69
    F: 0-59

***/
const score = 90;

if (score >= 90 && score <= 100) {
    console.log("Your grade is: A");
}
else if (score >= 80 && score <= 89) {
    console.log("Your grade is: B");
}
else if (score >= 70 && score <= 79) {
    console.log("Your grade is: c");
}
 else if (score >= 60 && score <= 69) {
    console.log("Your grade is: D");
}
else if (score >= 0 && score <= 59) {
    console.log("Your grade is: F");
}
else {
    console.log("Invalid score. Please enter a value between 0 and 100.");
}


/***

if you get more then 80 then inside your friend score. 
    If your friend get more than 80. then go for a lunch. 
    if your friend get below 80 but greater than or equal 60 then tell your friend, good luck next time. 
    if your friend get less than 60 but more than or equal to 40 then, keep your friend's message unseen.
    if your friend get less than 40, block your friend
if you get less than 80 go to home and sleep and act sad

Note: 
use nested if-else-if-else
*/

let result = 90;
if(result >=80){
    console.log("go for a lunch")
}
else {
    if (result < 80 && result >=60){
    console.log(" good luck next time. ")
   }
   else{
      if (result < 60 && result >=40){
      console.log(" keep your friend's message unseen. ")
     }
     else{
        if(result <40){
            console.log("block your friend")
        }
        else{
            console.log("go to home and sleep and act sad")
        }
     }  
}
}

/***

you have two numbers in two variables, called: num1, num2

now declare a variable called result. 
if num1 is bigger than num2 then result will be double of num1. if not, then the value of the variable result will be the sum of num1 and num2.

write a simple if-else. 

also, write it using ternary operator.

 */

var num1 = 4;
var num2 = 5;

var boss = (num1 > num2) ? (num1 * 2) : (num1 + num2);

console.log("Result:", boss);



/***

Ticket fare Calculator
    - Children (age < 10): free
    - Students get a 50% discount
    - Senior citizens (age >= 60) gets a 15% Discount
    - Otherwise Regular ticket fare 800 tk
*/

const ticket = 800;
const isStudent = 8