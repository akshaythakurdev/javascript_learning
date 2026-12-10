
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
            this._firstname = newFirstname;
        }
        else{
            console.error("First name must be non empty string");

        }
    }
        set lastname(newLastname){
        if(typeof newLastname === "string" && newLastname.length > 0 ){
            this._lastname = newLastname;
        }
        else{
            console.error("Last name must be non empty string");

        }
    }
    set age(newAge){
        if(typeof newAge ==="number" && newAge >= 0 ){
            this._age = newAge;

        }else{
            console.error("Age must be a non newgative number");
            
        }
    }
    
    get firstname(){
       return this._firstname 
    }
    get lastname(){
         return this._lastname 
    }
    get age(){
         return this._age
    }
    get fullname(){
        return this._firstname + " " + this._lastname   
    }
    
}


const person = new Person("Akshay", "Thakur", 30);
console.log(person.firstname);
console.log(person.lastname);
console.log(person.fullname);
console.log(person.age);
