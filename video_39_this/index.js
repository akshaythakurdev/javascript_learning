// this = reference to the object where THIS is used
//           (the object depends on the immediate context)                              function()}


const person1 = {
    name: "Spongebob",
    favFood: "Hamburgers",
    sayHello: function(){console.log(`Hi! I am ${this.favFood}`)},
eat() {console.log(`${this.name} is eating a ${this.favFood}`)},

}
const person2 = {
    name: "Patrick",
    favFood: "Pizza",
    sayHello: function(){console.log(`Hi! I am ${this.favFood}`)},
    eat: () => {console.log(`${this.name} is eating a ${this.favFood}`)},

}

person1.eat();
person2.eat();

console.log(this);

