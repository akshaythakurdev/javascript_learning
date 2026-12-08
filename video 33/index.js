const numbers = [1, 2, 3, 4, 5];


const squared = numbers.map(square);
const cubed = numbers.map(cube);

function square(num){
  return num**2;
}
function cube(num){
  return Math.pow(num,3);
}

console.log(squared, cubed);