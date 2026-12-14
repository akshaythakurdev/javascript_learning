// exp 1
// swap the values

// let a = 1;
// let b = 2;

// [a, b] = [b, a];

// console.log(`${a} & ${b}`);

//exp2
//swap 2 elements in an array

// const colors = ["red", "green", "blue", "black", "white"];

// [colors[0], colors[4]] = [colors[4], colors[0]];

// console.log(colors);
// console.log(colors.sort());

//exp 3
//assign array elements to variables

// const colors = ["red", "green", "blue", "black", "white"];

// const[firstColor, secondColor, thirdColor, ...restOfColors] = colors;

// console.log(firstColor);
// console.log(secondColor);
// console.log(thirdColor);
// console.log(restOfColors);


//exp 4
// extract values from objects

// const person1 = {
//     firstName: "Akshay",
//     lastName: "Thakur",
//     age: 25,
//     job: "dev"
// }
// const person2 = {
//     firstName: "John",
//     lastName: "Doe",
//     age: 40
// }


// const {firstName, lastName, age, job = "unemployed"} = person2;

// console.log(firstName);
// console.log(lastName);
// console.log(age);
// console.log(job);

//exp 5
//Destructure in function parameters

function displayPerson({firstName, lastName, age, job = "unemployed"}) {
    console.log(`${firstName} ${lastName}`);
    console.log(age);
    console.log(job);
    
    
    
}

const person1 = {
    firstName: "Akshay",
    lastName: "Thakur",
    age: 25,
    job: "dev"
}
const person2 = {
    firstName: "John",
    lastName: "Doe",
    age: 40
}

displayPerson(person1);