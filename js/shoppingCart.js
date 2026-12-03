// =====================================================
//  Checkpoint OOP – Shopping Cart classes
//  Author: Hakim Athamnia
// =====================================================

// ---------- 1. Product ----------
// Stores the id, the name and the price of a product.
class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

// ---------- 2. ShoppingCartItem ----------
// One line of the cart: a product and its quantity.
class ShoppingCartItem {
  constructor(product, quantity = 1) {
    this.product = product;
    this.quantity = quantity;
  }

  // 3. Total price of this line = unit price × quantity
  getTotalPrice() {
    return this.product.price * this.quantity;
  }
}

// ---------- 4. ShoppingCart ----------
// Contains an array of ShoppingCartItem instances.
class ShoppingCart {
  constructor() {
    this.items = [];
  }

  // Finds the cart line of a product (or undefined if it is not in the cart)
  findItem(productId) {
    return this.items.find(item => item.product.id === productId);
  }

  // 5.2 Total number of items inside the cart (sum of the quantities)
  getTotalItems() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  // Total price of the whole cart
  getTotalPrice() {
    return this.items.reduce((total, item) => total + item.getTotalPrice(), 0);
  }

  // 5.3 Add items: if the product is already in the cart, only the quantity grows
  addItem(product, quantity = 1) {
    if (quantity <= 0) return;

    const existingItem = this.findItem(product.id);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push(new ShoppingCartItem(product, quantity));
    }
  }

  // 5.4 Remove items
  // - removeItem(id)       → removes the whole line from the cart
  // - removeItem(id, 2)    → removes only 2 units (the line disappears when it reaches 0)
  removeItem(productId, quantity) {
    const item = this.findItem(productId);
    if (!item) return;

    if (quantity === undefined || quantity >= item.quantity) {
      this.items = this.items.filter(cartItem => cartItem.product.id !== productId);
    } else {
      item.quantity -= quantity;
    }
  }

  // 5.5 Display cart items in the console
  displayCart() {
    if (this.items.length === 0) {
      console.log("The cart is empty.");
      return;
    }

    console.log("----- Shopping cart -----");
    this.items.forEach(item => {
      console.log(
        `${item.product.name} | ${item.product.price} $ x ${item.quantity} = ${item.getTotalPrice()} $`
      );
    });
    console.log(`Total items: ${this.getTotalItems()}`);
    console.log(`Total price: ${this.getTotalPrice()} $`);
    console.log("-------------------------");
  }
}

// Lets Node.js use the classes (for test.js). Ignored by the browser.
if (typeof module !== "undefined") {
  module.exports = { Product, ShoppingCartItem, ShoppingCart };
}
