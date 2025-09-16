//Nathan Vong
//U07506458

//Step 2 - Define product array
console.log(`--- Steps 1 - 5 ---\n`);
let productList = [
    {
        name: "apple",
        category: "groceries",
        price: 2.00,
        quantity: 10
    },
    {
        name: "jacket",
        category: "apparel",
        price: 25.00,
        quantity: 5
    },
    {
        name: "detergent",
        category: "household",
        price: 8.00,
        quantity: 12
    },
    {
        name: "tv",
        category: "electronics",
        price: 300.00,
        quantity: 3
    },
    {
        name: "shoes",
        category: "apparel",
        price: 50.00,
        quantity: 7
    }
]

//Step 3 - for...of loop for discount
for (let product of productList) {
    switch (product.category) {
        case "electronics":
            product.price *= 0.8
            break;
        case "apparel":
            product.price *= 0.85
            break;
        case "groceries":
        case "household":
            product.price *= 0.9
            break;
        default:
            break;
    }
}

//Step 4 - create variable customerType, write if...else for additional discount
//Step 5 - use for or while loops to simulate checkout process for three customers
let customerList = [
    {
        name: "customer1",
        customerType: "student",
    },
    {
        name: "customer2",
        customerType: "senior",
    },
    {
        name: "customer3",
        customerType: "regular",
    }
];

for (let customer of customerList) {
    let cartTotal = 0;
    for (let product of productList) {
        cartTotal += product.price;
        product.quantity -= 1;
    }
    if (customer.customerType == "senior") {
        cartTotal *= 0.93;
    } else if (customer.customerType == "student") {
        cartTotal *= 0.95;
    }
    console.log(`${customer.name} ${customer.customerType}, has a cart total of $${cartTotal.toFixed(2)}`);
}

console.log(`\n--- Steps 6 - 7 ---\n`); //line break

//Step 6 - use for...in loop to log each key-value pair for a single product after discounts are applied
let product = productList[3];
for (let key in product) {
    console.log(`${key}: ${product[key]}`);
}

//Step 7 - use object.entries() to log all product info after inventory is updated
for (let product of productList) {
    console.log("--- Product ---");
    for (let [key, value] of Object.entries(product)) {
        console.log(`${key}: ${value}`);
    }
}