function isleapYear(year){
    if(year % 100 !== 0 && year % 4 === 0 ){
        return true;
    }
    else if (year %400 === 0 && year % 100 === 0){
        return true;
    }
    return false;

}

const leapYear = isleapYear(2000)
const leapYear1 = isleapYear(2100)
const leapYear2 = isleapYear(2200)
const leapYear3 = isleapYear(2020)
const leapYear4 = isleapYear(2016)
console.log(leapYear, leapYear1, leapYear2, leapYear3, leapYear4)