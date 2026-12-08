// reduce the elements of an array to a single value

const prices = [5, 30, 10, 25, 15, 20];

const total = prices.reduce((accumulator, element) => 
  accumulator + element
);
console.log(total);



// Step	Accumulator	Element	New accumulator
// 1	    0	        5	     5
// 2	    5	        30	    35
// 3	    35	        10	    45
// 4	    45	        25	    70
// 5	    70	        15	    85
// 6	    85	        20	   105

const grades = [75, 50, 90, 80, 65, 95];

const maximum = grades.reduce(getMax);
console.log(maximum);
const minimum = grades.reduce(getMin);
console.log(minimum);
function getMax(accumulator, element){
    return Math.max(accumulator,element)
}
function getMin(accumulator, element){
    return Math.min(accumulator,element)
}