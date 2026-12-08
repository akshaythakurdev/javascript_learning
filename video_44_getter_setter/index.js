
// class Rectangle {
//     constructor(width, height) {
//         this.width = width;
//         this.height = height;
//     }

//     set width(newWidth) {
//         if (newWidth > 0) {
//             this._width = newWidth
//         }
//         else {
//             console.log("Width must be possitive number");
//         }
//     }

//     set height(newHeight) {
//         if (newHeight > 0) {
//             this._height = newHeight

//         } else {
//             console.log("Height must be possitive number");

//         }
//     }

//     get width() {
//         return `${this._width.toFixed(1)} cm`;
//     }
//     get height() {
//         return `${this._height.toFixed(1)} cm`;
//     }

//     get area(){
//         return `${this._width.toFixed(1) * this._height.toFixed(1)} cm^2`;
//     }
// }


// const rectangle = new Rectangle(3, 4);



// console.log(rectangle.width);
// console.log(rectangle.height);
// console.log(rectangle.area);


class Person{

    constructor(firstname, lastname, age){
        this.firstname = firstname;
        this.lastname = lastname;
        this.age = age;
    }

    set firstname(newFirstname){
        if(typeof newFirstname === "string" && newFirstname.length > 0 ){
            this.firstname
        }
        else{

        }
    }
    
    
}


const person = new Person("", 69, "abc");
console.log(person.firstname);
console.log(person.lastname);
console.log(person.age);
