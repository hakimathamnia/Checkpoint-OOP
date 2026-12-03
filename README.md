# Checkpoint OOP – Shopping Cart in Object-Oriented JavaScript

**Author:** Hakim Athamnia ([@hakimathamnia](https://github.com/hakimathamnia)) · GoMyCode – OOP (Object-Oriented Programming in JavaScript)

The shopping cart from the DOM checkpoint ([DOM-Project-1](https://github.com/hakimathamnia/DOM-Project-1)), rewritten with **JavaScript classes**. The page no longer reads the prices and quantities from the HTML: everything comes from the `ShoppingCart` object.

### 🔗 [Live demo](https://hakimathamnia.github.io/Checkpoint-OOP/)

## The classes (`js/shoppingCart.js`)

| Class | Properties | Methods |
|---|---|---|
| `Product` | `id`, `name`, `price` | – |
| `ShoppingCartItem` | `product`, `quantity` | `getTotalPrice()` → price × quantity |
| `ShoppingCart` | `items` (array of `ShoppingCartItem`) | `getTotalItems()`, `getTotalPrice()`, `addItem(product, quantity)`, `removeItem(productId, quantity)`, `displayCart()`, `findItem(productId)` |

Some choices I made:
- `addItem()` does not create a second line if the product is already in the cart: it only increases the quantity.
- `removeItem(id)` removes the whole line, and `removeItem(id, 1)` removes only one unit. When the quantity reaches 0, the line is removed. The ➖ button of the page uses this.
- `getTotalItems()` returns the number of units (the sum of the quantities), not the number of lines.
- `displayCart()` prints each line, the number of items and the total price in the console.

## Tests (`js/test.js`)

The test file follows the steps of the checkpoint: create products, create a cart, add items, display the cart, remove an item.

```bash
node js/test.js
```

Output:

```
After adding items:
----- Shopping cart -----
Baskets | 100 $ x 1 = 100 $
Socks | 20 $ x 4 = 80 $
Bag | 50 $ x 2 = 100 $
Total items: 7
Total price: 280 $
-------------------------

After removing the bag and 1 pair of socks:
----- Shopping cart -----
Baskets | 100 $ x 1 = 100 $
Socks | 20 $ x 3 = 60 $
Total items: 4
Total price: 160 $
-------------------------

Checks:
Total items is 4 → true
Total price is 160 $ → true
Bag is no longer in the cart → true
```

## The web page (`index.html` + `js/app.js`)

The page keeps the design of the DOM checkpoint, but the product cards are now created in JavaScript from `Product` objects.

| Button | What it calls |
|---|---|
| ➕ | `cart.addItem(product, 1)` |
| ➖ | `cart.removeItem(product.id, 1)` |
| 🗑️ | `cart.removeItem(product.id)` and the card is removed from the page |
| ❤️ | toggles the `liked` class (the heart turns red) |

After every click, `updatePage()` reads the quantities, the total price and the number of items from the cart object, and `cart.displayCart()` shows the cart in the browser console (F12).

## Project structure

```
index.html            → page (header and design from the DOM checkpoint)
style/style.css       → styles
js/shoppingCart.js    → Product, ShoppingCartItem and ShoppingCart classes
js/app.js             → page logic using the classes
js/test.js            → console tests with Node.js
assets/               → product images
```

## Run it

- **Page:** open `index.html` in a browser, or use the live demo.
- **Tests:** `node js/test.js` (Node.js required).
