// function expressions = a way to define functions as
//                         values or variables




// const hello = function(){
//     console.log("Hello");
    
// }
// hello(); //invoking


// setTimeout(function(){
//     console.log("Hello");
    
// },3000 );

const numbers = [1, 2, 3, 4, 5, 6];

const squares = numbers.map(function (element){
    return Math.pow(element, 2)
});

const cubes = numbers.map(function (element){
    return Math.pow(element, 3)
});
const evenNums = numbers.filter(function(element){
    return element % 2 !== 0;
});
const total = numbers.reduce(function(acc, element){
    return acc + element;
});

//extra
const filterCubesEvenTotal = numbers.map(function (element){
    return Math.pow(element, 3)
})
.filter(function(element){
    return element % 2 === 0;
})
.reduce(function(acc, element){
    return acc + element;
});
console.log(filterCubesEvenTotal);