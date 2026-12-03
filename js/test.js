// =====================================================
//  Checkpoint OOP – Tests of the classes
//  Run with: node js/test.js
// =====================================================

const { Product, ShoppingCart } = require("./shoppingCart.js");

// 6.1 Create products
const baskets = new Product(1, "Baskets", 100);
const socks = new Product(2, "Socks", 20);
const bag = new Product(3, "Bag", 50);
console.log("Products created:", baskets, socks, bag);

// 6.2 Create a shopping cart
const cart = new ShoppingCart();
console.log("\nNew cart:");
cart.displayCart();

// 6.3 Add items to the cart
cart.addItem(baskets, 1);
cart.addItem(socks, 3);
cart.addItem(bag, 2);
cart.addItem(socks, 1); // already in the cart → quantity becomes 4

// 6.4 Display the cart
console.log("\nAfter adding items:");
cart.displayCart();

// 6.5 Remove an item from the cart
cart.removeItem(bag.id);      // removes the whole "Bag" line
cart.removeItem(socks.id, 1); // removes only 1 pair of socks

console.log("\nAfter removing the bag and 1 pair of socks:");
cart.displayCart();

// Small checks of the expected results
console.log("\nChecks:");
console.log("Total items is 4 →", cart.getTotalItems() === 4);
console.log("Total price is 160 $ →", cart.getTotalPrice() === 160);
console.log("Bag is no longer in the cart →", cart.findItem(bag.id) === undefined);
