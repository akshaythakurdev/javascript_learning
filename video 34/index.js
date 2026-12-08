let numbers = [1, 2, 3, 4, 5, 6, 7];

let evenNums = numbers.filter(isEven);
let oddNums = numbers.filter(isOdd);
function isEven(element){
return element %2 === 0;
}
function isOdd(element){
return element %2 !== 0;
}
console.log(evenNums);
console.log(oddNums);

const ages = [16, 17, 18, 18, 19, 20, 60];
const adults = ages.filter(isAdult);
console.log(adults);
const children = ages.filter(isChild);
console.log(children);
function isAdult(element){
  return element >= 18 
 
}

function isChild(element){
   return element < 18 
}

// ----------- EXAMPLE 3 -----------
const words = ['apple', 'orange', 'kiwi', 'banana', 'pomegranate', 'coconut',];

const longWords = words.filter(getLongWords); 
const shortWords = words.filter(getshortWords); 
console.log(longWords);
console.log(shortWords);

function getLongWords(element){
  return element.length > 6;
}

function getshortWords(element){
  return element.length  <= 6;
}