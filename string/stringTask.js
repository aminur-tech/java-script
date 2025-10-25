// Count how many times a string has the letter a
const school = 'Dhuliapur High School'
console.log(school.split('a').length-1) 


// Count how many times a string has the letter a or A

const college = "NOBO jion polytechnic institute"
const count =college.toLowerCase().split('o').length-1
console.log(count)


// Check whether a string contains all the vowels a, e, i, o, u
const str = "education";
const vowels = ['a', 'e', 'i', 'o', 'u'];
const lowerStr = str.toLowerCase();

let hasAll = true;

for (let i = 0; i < vowels.length; i++) {
    if (!lowerStr.includes(vowels[i])) {
        hasAll = false;
    }
}

console.log("Has all vowels:", hasAll);




// Capitalize Every first Letter of each word in a String
let string = "capitalize every first letter of each word in a string";

let result = string
  .split(" ")
  .map(w => w[0].toUpperCase() + w.slice(1))
  .join(" ");

console.log(result);






