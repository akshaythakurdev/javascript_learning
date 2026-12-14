
// const person = {
//     fullName: "Akshay Thakur",
//     age: 25,
//     isStudent: true,
//     hobbies: ["dev", "dooomscrolling", "gaming"],
//     address: {
//         street: "powai",
//         city: "Mumbai",
//         country: "India",
//     }
// }

// // console.log(person.fullName);
// // console.log(person.age);
// // console.log(person.isStudent);
// // console.log(person.hobbies.join(", "));
// // console.log(person.address.city);
// // console.log(typeof person.address);

// for(const property in person.address){
//     console.log(person.address[property]);
    
// }


class Person{
    constructor(name, age, ...address){
        this.name = name;
        this.age = age;
        this.address = new Address(...address);
    }
}

class Address {
    constructor(street, city, country) {
        this.street = street;
        this.city = city;
        this.country = country;
    }

}

const person1 = new Person("Akshay", 25, "124", "mumbai", "india");
const person2 = new Person("John", 26, "1245", "raigad", "alibaug");
const person3 = new Person("Jessica", 27, "12456", "pune", "parvati");

console.log(person3.address);
