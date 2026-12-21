// Constants and Variables
const GST_RATE = 0.05;      // 5% GST
const DISCOUNT_RATE = 0.10; // 10% Discount when total >= 200
let cart = [];

const foodMenu = [
  { id: 1, name: "Veg Fried Rice", price: 80 },
  { id: 2, name: "Chicken Biryani", price: 150 },
  { id: 3, name: "Masala Dosa", price: 60 },
  { id: 4, name: "Sandwich", price: 50 },
  { id: 5, name: "Fresh Juice", price: 40 }
];

// Function Declaration: calculate subtotal
function calculateSubtotal(price, qty) {
  return price * qty;
}

// Function Expression: calculate GST
const calculateGST = function (amount) {
  return amount * GST_RATE;
};

// Arrow Function: calculate discount (10% if total >= ₹200)
const calculateDiscount = (amount) => (amount >= 200 ? amount * DISCOUNT_RATE : 0);

// Render Food Menu Cards
function renderMenu(searchText = "") {
  const menuGrid = document.getElementById("menuGrid");
  menuGrid.innerHTML = "";

  const filteredItems = foodMenu.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  filteredItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "food-card";
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p class="price">₹${item.price}</p>
      <button class="add-btn" onclick="addToCart(${item.id})">Add to Cart</button>
    `;
    menuGrid.appendChild(card);
  });
}

// Search Input Event
document.getElementById("searchInput").addEventListener("input", function () {
  renderMenu(this.value);
});

// Add Item to Cart
function addToCart(id) {
  const foodItem = foodMenu.find((item) => item.id === id);
  const existingItem = cart.find((item) => item.id === id);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({ ...foodItem, qty: 1 });
  }

  renderCart();
}

// Update Quantity
function updateQty(id, change) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    removeItem(id);
  } else {
    renderCart();
  }
}

// Remove Item from Cart
function removeItem(id) {
  cart = cart.filter((item) => item.id !== id);
  renderCart();
}

// Render Cart and Bill
function renderCart() {
  const cartContainer = document.getElementById("cartContainer");

  if (cart.length === 0) {
    cartContainer.innerHTML = <p class="empty-text">Your cart is empty. Add something from the menu.</p>;
    document.getElementById("subtotal").textContent = "0.00";
    document.getElementById("gst").textContent = "0.00";
    document.getElementById("discount").textContent = "0.00";
    document.getElementById("finalTotal").textContent = "0.00";
    return;
  }

  let total = 0;
  let tableHTML = `
    <table class="cart-table">
      <thead>
        <tr>
          <th>Item</th>
          <th>Price</th>
          <th>Qty</th>
          <th>Subtotal</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
  `;

  cart.forEach((item) => {
    const sub = calculateSubtotal(item.price, item.qty);
    total += sub;

    tableHTML += `
      <tr>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
          ${item.qty}
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
        </td>
        <td>₹${sub.toFixed(2)}</td>
        <td><button class="remove-btn" onclick="removeItem(${item.id})">Remove</button></td>
      </tr>
    `;
  });

  tableHTML += </tbody></table>;
  cartContainer.innerHTML = tableHTML;

  const gst = calculateGST(total);
  const discount = calculateDiscount(total);
  const amountToPay = total + gst - discount;

  document.getElementById("subtotal").textContent = total.toFixed(2);
  document.getElementById("gst").textContent = gst.toFixed(2);
  document.getElementById("discount").textContent = discount.toFixed(2);
  document.getElementById("finalTotal").textContent = amountToPay.toFixed(2);
}

// Place Order Button
document.getElementById("placeOrderBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty! Add items first.");
    return;
  }

  const confirmed = confirm("Do you want to place this order?");
  if (!confirmed) return;

  const customerName = prompt("Enter your name:");
  if (!customerName || customerName.trim() === "") return;

  const finalAmount = document.getElementById("finalTotal").textContent;
  document.getElementById("orderMessage").textContent =
    Order placed for ${customerName.trim()}. Total paid: ₹${finalAmount};

  alert(Order placed successfully for ${customerName.trim()}!);

  cart = [];
  renderCart();
});

// Initialize Menu when page loads
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
});