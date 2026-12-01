/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee! 
*/


// ==========================================
// 1️⃣ Values & Variables
// ==========================================

let studentName = "Ahmed"
const pizzaFlavor = "pepperoni" 


// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel = 10 
let isPizzaHot = true
let deliveryAddress = "Qaliub"

console.log(typeof hungerLevel)
console.log(typeof isPizzaHot)
console.log(typeof deliveryAddress)

// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================

let pizzaCost = "85"
let convertedPizzaCost = Number(pizzaCost)

let tip = 15
let extraPount = Number(true)

console.log(convertedPizzaCost + tip + extraPount)

// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let totalBill = convertedPizzaCost + tip
let minutesWaiting = 45 + 15
if(minutesWaiting % 2 === 0) console.log("Even")
else console.log("Odd")

// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
//First guess: 13
console.log(2 + 3 * 4 - 1)

//Second guess: 15
console.log((2 + 3) * (4 - 1))

// ==========================================
// 6️⃣ If / Else Statements
// ==========================================


if(isPizzaHot && hungerLevel > 7) {
    console.log("OPEN THE DOOR AND SPRINT")
}
else if(hungerLevel > 5 && hungerLevel < 7){
    console.log("Walk, you have dignity")
}
else {
    console.log("Order sushi next time")
}
    
// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

let value = hungerLevel > 5
// Expression: evaluates to a boolean value (true or false).

if (hungerLevel > 5) {
    console.log("khaled is hungry");
}
// Statement: performs an action if the condition is true.


// ==========================================
// 8️⃣ Strings
// ==========================================

console.log(pizzaFlavor.toUpperCase())
console.log(pizzaFlavor.length)
console.log(pizzaFlavor.includes("pepper"))



// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`Student Name: ${studentName}, Flavor: ${pizzaFlavor}, Total Bill: ${totalBill}, Minutes Waiting: ${minutesWaiting}`)


// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let toppings = ["pepperoni", "pineapple", "barbecue"]
let order = {
    customer: "Khaled",
    flavor: "pepperoni",
    isDelivered: false
}
//Pizza arrived: 
order.isDelivered = true 
console.log(toppings)
console.log(order)

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================
//regular function
function calculateTotal(price, tip) {
    return price + tip
}
let result1 = calculateTotal(85, 15)
console.log(result1)
//arrow function
const calculateTotalArrow = (price, tip) => price + tip
let result2 = calculateTotalArrow(85, 15);
console.log(result2)

// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================

let stops = ["Ahmed", "Sara", "Mona", "Tarek"];

for (let i = 0; i < stops.length; i++) {

    console.log(`Delivering to ${stops[i]}...`);

    if (stops[i] === "Ahmed") {
        break;
    }
}


// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕