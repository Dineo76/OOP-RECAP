class Car { 
    constructor(brand, year) { 
        this.brand = brand; 
        this.year = year; 
} 

displayInfo() { console.log(`${this.brand} was made in ${this.year}`); } 
} 

const myCar = new Car("Jeep Wrangler", 2023); myCar.displayInfo();