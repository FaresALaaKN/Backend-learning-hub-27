/* Part 0 - The Buggy JavaScript

function calculateOrderTotal(items, discount){
    let total = 0; 
    for(let i = 0; i < items; i++){
        total += items[i].price * items[i].quantity;
    }
    return total - discount; 
}

let order = {
    customer: "Layla", 
    items: [
        {price: "250 EGP", quantity: 2}, 
        {price: 100, quantity: 1}
    ]
}
console.log(calculateOrderTotal(order.items, "50"));
console.log(order.shippingAddress.city);

 */
// ============================================================
// Part 1 - Add Types
// ============================================================
// function calculateOrderTotal(items: [{price: number, quantity: number}], discount: number): number{
//     let total = 0; 
//     for(let i = 0; i < items.length; i++){
//         total += items[i].price * items[i].quantity;
//     }
//     return total - discount; 
// }

// let order = {
//     customer: "Layla", 
//     items: [
//         {price: "250 EGP", quantity: 2}, 
//         {price: 100, quantity: 1}
//     ]
// }
// console.log(calculateOrderTotal(order.items, "50"));
// console.log(order.shippingAddress.city);


// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus = ("pending" | "shipped" | "delivered" | "cancelled"); 
function canCancelOrder(status: OrderStatus): boolean {
    if(status === "pending" || status === "shipped") return true
    else return false;
}
console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));
// console.log(canCancelOrder("refunded"));

// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

type WarehouseBin = [number, number]; 
let bin1: WarehouseBin = [4, 12];
console.log(bin1);

// let bin2: WarehouseBin = [12, "A"];

// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //
interface Product {
    id: string, 
    name: string, 
    price: number, 
    costPrice: number
}

interface OrderItem {
    product: Product, 
    quantity: number
}

interface Order {
    id: string, 
    customer: string, 
    items: OrderItem[], 
    status: OrderStatus, 
    shippedAt?: string, //optional 
    readonly createdAt: string
};
// b) Create some data //
let product: Product = {
    id: "101", 
    name: "Laptop", 
    price: 15000, 
    costPrice: 10000
};

let pendingOrder: Order = {
    id: "102", 
    customer: "Layla", 
    status: "pending", 
    createdAt: new Date().toISOString(), 
    items: [{product: product, quantity: 2}]
};
// c) Ship it //
pendingOrder.status = "shipped"; 
pendingOrder.shippedAt = new Date().toISOString();
console.log(pendingOrder);
// pendingOrder.status = "refunded";

// d) Test `readonly` //
// pendingOrder.createdAt = "2020-01-01"

// e) Update the total function //

function calculateOrderTotal(items: OrderItem[], discount: number = 0): number {
    let total = 0;
    for (let i = 0; i < items.length; i++) {
        total += items[i].product.price * items[i].quantity;
    }
    return total - discount;
}
console.log(calculateOrderTotal(pendingOrder.items));

// ============================================================
// Part 5 - Type Narrowing
// ============================================================

let products: Product[] = [product];

function findProductById(id: string | number): Product | undefined {
    if (typeof id === "number") {
        id = String(id);
    }

    let found = products.find(function(p) {return p.id === id});

    if (!found) {
        console.log("Product not found!");
    }
    return found;
}

let result1 = findProductById("101");
let result2 = findProductById(101);

if (result1) {
    console.log("String ID result:", result1);
} else {
    console.log("Product not found!");
}

if (result2) {
    console.log("Number ID result:", result2);
} else {
    console.log("Product not found!");
}

// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(items: T[]): T | undefined {
    return items[0];
}

console.log(getFirst(pendingOrder.items));

console.log(getFirst(["Apple", "Banana", "Orange"]));

console.log(getFirst([]));

interface ApiResponse<T> {
    data: T;
    message: string;
}

let orderResponse: ApiResponse<Order> = {
    data: pendingOrder,
    message: "Order loaded successfully"
};

let productResponse: ApiResponse<Product> = {
    data: product,
    message: "Product loaded successfully"
};

console.log(orderResponse);
console.log(productResponse);

// let invalidResponse: ApiResponse<Order> = {
//     data: "test", 
//     message: "Invalid"
// }
// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct = Omit<Product, "id">;
type ProductPreview = Pick<Product, "id" | "name">;
type ProductUpdate = Partial<Omit<Product, "id">>;
type PublicProduct = Omit<Product, "costPrice">;


let newProduct: NewProduct = {
    name: "Phone",
    price: 8000,
    costPrice: 6000
};

let preview: ProductPreview = {
    id: "101",
    name: "Laptop"
};

let changes: ProductUpdate = {
    price: 14000
};

let publicProduct: PublicProduct = {
    id: "101",
    name: "Laptop",
    price: 15000
};

console.log(newProduct);
console.log(preview);
console.log(changes);
console.log(publicProduct);

function createProduct(input: NewProduct): Product {
    return {
        id: String(Date.now()),
        ...input
    };
}
let createdProduct = createProduct(newProduct);
console.log(createdProduct);

function updateProduct(product: Product, changes: ProductUpdate): Product {
    return {
        ...product,
        ...changes
    };
}

let originalProduct: Product = {
    id: "101",
    name: "Laptop",
    price: 15000,
    costPrice: 12000
};

let updatedProduct = updateProduct(originalProduct, {
    price: 13500
});
console.log("Original:", originalProduct);
console.log("Updated:", updatedProduct);

function toPublicProduct(product: Product): PublicProduct {
    let { costPrice, ...publicData } = product;

    return publicData;
}
let publicResult = toPublicProduct(originalProduct);
console.log(publicResult);

// console.log(publicResult.costPrice);
