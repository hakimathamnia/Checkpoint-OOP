// =====================================================
//  Checkpoint OOP – Page logic
//  Author: Hakim Athamnia
//  The page only uses the Product / ShoppingCart objects:
//  the quantities and totals always come from the cart object.
// =====================================================

// ---------- Products of the shop ----------
const products = [
  new Product(1, "Baskets", 100),
  new Product(2, "Socks", 20),
  new Product(3, "Bag", 50),
];

// Extra display data (image and text) for each product id
const productDetails = {
  1: { image: "assets/baskets.png", text: "This is a basket" },
  2: { image: "assets/socks.png", text: "This is a socks" },
  3: { image: "assets/bag.png", text: "This is a Bag" },
};

// ---------- The cart ----------
const cart = new ShoppingCart();

const listElement = document.querySelector(".list-products");
const totalElement = document.querySelector(".total");
const totalItemsElement = document.querySelector("#total-items");

// Creates the card of one product
function createProductCard(product) {
  const details = productDetails[product.id];
  const item = cart.findItem(product.id);
  const quantity = item ? item.quantity : 0;

  const card = document.createElement("div");
  card.className = "card-body";
  card.dataset.id = product.id;
  card.innerHTML = `
    <div class="card" style="width: 18rem">
      <img src="${details.image}" class="card-img-top" alt="${product.name}" />
      <div class="card-body">
        <h5 class="card-title">${product.name}</h5>
        <p class="card-text">${details.text}</p>
        <h4 class="unit-price">${product.price} $</h4>
        <div>
          <i class="fas fa-plus-circle"></i>
          <span class="quantity">${quantity}</span>
          <i class="fas fa-minus-circle"></i>
        </div>
        <div>
          <i class="fas fa-trash-alt"></i>
          <i class="fas fa-heart"></i>
        </div>
      </div>
    </div>`;

  // "+" → add one unit to the cart
  card.querySelector(".fa-plus-circle").addEventListener("click", () => {
    cart.addItem(product, 1);
    updatePage();
  });

  // "-" → remove one unit from the cart
  card.querySelector(".fa-minus-circle").addEventListener("click", () => {
    cart.removeItem(product.id, 1);
    updatePage();
  });

  // Trash → remove the product from the cart and from the page
  card.querySelector(".fa-trash-alt").addEventListener("click", () => {
    cart.removeItem(product.id);
    const index = products.indexOf(product);
    products.splice(index, 1);
    updatePage();
  });

  // Heart → like / unlike
  const heart = card.querySelector(".fa-heart");
  heart.addEventListener("click", () => heart.classList.toggle("liked"));

  return card;
}

// Updates the quantities and the totals from the cart object
function updatePage() {
  listElement.querySelectorAll(":scope > .card-body").forEach(card => {
    const product = products.find(p => p.id === Number(card.dataset.id));

    // The product was deleted → remove its card
    if (!product) {
      card.remove();
      return;
    }

    // Quantity shown on the card
    const item = cart.findItem(product.id);
    card.querySelector(".quantity").textContent = item ? item.quantity : 0;
  });

  if (products.length === 0) {
    listElement.innerHTML = '<p class="empty-cart">No more products.</p>';
  }

  totalElement.textContent = `${cart.getTotalPrice()} $`;
  totalItemsElement.textContent = cart.getTotalItems();

  // Also show the cart in the browser console (F12)
  cart.displayCart();
}

// ---------- First display ----------
products.forEach(product => listElement.appendChild(createProductCard(product)));
updatePage();
