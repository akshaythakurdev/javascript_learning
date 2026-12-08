// if keyword added on properties and method in class 
// it belongs to the class only . cant use for objects

// class MathUtil{
//     name = "akshay";
//     static PI = 3.14159;
//     static getDiameter(radius){
//         return radius * 2;
//     }
//     static getCircumference(radius){
//         return 2 * this.PI * radius;
//     }
//     static getArea(radius){
//         return  this.PI * Math.pow(radius, 2) ;
//     }

// }
// // const MathUtil1 = new MathUtil();

// console.log(MathUtil.PI);
// console.log(MathUtil.name);
// console.log(MathUtil.getDiameter(4));
// console.log(MathUtil.getCircumference(6));
// console.log(MathUtil.getArea(10));


class User{
    static userCount = 0;
    constructor(username){
        this.username = username;
        User.userCount++;
    }
    sayHello(){
        console.log(`Hello, my username is ${this.username}`);
        
    }
    static getUserCount(){
        console.log(`There are ${this.userCount} usrs online`);
        
    }
}

const user1 = new User("Akshay");
const user2 = new User("Thakur");
const user3 = new User("Nobita");

console.log(user1.username);
console.log(user2.username);
console.log(user3.sayHello());

user1.sayHello();
user2.sayHello();
user3.sayHello;

User.getUserCount();

