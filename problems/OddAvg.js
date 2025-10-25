function OddAvg(numbers){
    let Odds = [];
    for(const num of numbers){
        if(num % 2 == 1){
            // console.log(num)
            Odds.push(num)
        }
    }
    console.log(Odds)
    let sum = 0;
    for(const numbers of Odds){
        sum = sum + numbers;
    }
      console.log(sum)
      const count = Odds.length;
      const average = sum / count;
      return average;

}
const numbers = [12,11,21,31,42,34,53]
const avg =OddAvg(numbers)
console.log(avg)