// class = (ES6 feature) provides a more structured and cleaner way to 
//               work with objects compared to traditional constructor functions
//               ex. static keyword, encapsulation, inheritance

class Product{
    constructor(name, price){
        this.name = name;
        this.price = price;
    }

    displayProduct(){
        console.log(`Product: ${this.name}`);
        console.log(`Price: $${this.price.toFixed(2)}`);
        
    }
    calculateTotal(salesTax){
        return this.price + (this.price * salesTax);
    }

}
const salesTax = 0.05;

let product1 = new Product("ghee", 26.3287);

product1.displayProduct();
let total = product1.calculateTotal(salesTax);
total = total.toFixed(2);

console.log(`Total price with tax ${total}`);

console.log(product1.calculateTotal(23)
);

