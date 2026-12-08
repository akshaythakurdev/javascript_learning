// object = A collection of related properties and/or methods
//                Can represent real world objects (people, products, places)
//                object = {key:value,
//                                 function()}


const person1 = {
    firstName: "Spongebob",
    lastName: "Squarepants",
    age: 30,
    isEmployed: true,
    sayHello: () => console.log("Hi! I am spongebob"),
    eat: () => console.log("Hi! I am eating a Krabby Patty"),
}

const person2 = {
    firstName: "Patrick",
    lastName: "Star",
    age: 42,
    isEmployed: false,
    sayHello: () => console.log("Hi! I am Patriock"),
    eat: () => console.log("Hi! I am eating a Pizza"),

}

console.log(person2.lastName)
console.log(person2.age)
console.log(person2.firstName)
console.log(person2.isEmployed)
person2.sayHello();
person2.eat();