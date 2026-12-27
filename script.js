
// =====================================
// MODULE 1: VARIABLES AND SCOPE
// =====================================

// Global variables
const canteenName = "Campus Canteen";
const gstRate = 5;

function exploreScope() {

    var food = "Veg Pizza";
    let quantity = 2;
    const price = 120;

    function calculateAmount() {
        return price * quantity;
    }

    // Block Scope
    if (true) {
        let discount = 20;
        const tax = 5;

        console.log("Block Scope:", discount, tax);
    }

    // Lexical Scope
    function cartDetails() {
        let total = 300;

        function displayCart() {
            console.log("Lexical Scope:", total);
        }

        displayCart();
    }

    cartDetails();

    console.log("Global Scope:", canteenName);
    console.log("Function Scope:", calculateAmount());

    document.getElementById("scopeOutput").innerText =
        "Canteen: " + canteenName +
        " | Food: " + food +
        " | Quantity: " + quantity +
        " | Total: ₹" + calculateAmount();
}

document.getElementById("scopeBtn").addEventListener("click", exploreScope);


// =====================================
// MODULE 2: JAVASCRIPT FUNCTIONS
// =====================================

const functionOutput =
    document.getElementById("functionOutput");

// Function Declaration
function calculateTotal(price, quantity) {
    return price * quantity;
}

document.getElementById("declarationBtn").addEventListener("click", function() {

    let total = calculateTotal(120, 2);

    functionOutput.innerText =
        "Function Declaration: Total Price = ₹" + total;
});


// Function Expression
const calculateGST = function(amount) {
    return amount * 0.05;
};

document.getElementById("expressionBtn").addEventListener("click", function() {

    let gst = calculateGST(500);

    functionOutput.innerText =
        "Function Expression: GST = ₹" + gst;
});


// Arrow Function
const calculateDiscount = (amount) => amount * 0.10;

document.getElementById("arrowBtn").addEventListener("click", function() {

    let discount = calculateDiscount(500);

    functionOutput.innerText =
        "Arrow Function: Discount = ₹" + discount;
});


// Anonymous Function
document.getElementById("anonymousBtn").addEventListener("click", function() {

    functionOutput.innerText =
        "Anonymous Function: Welcome to Campus Canteen!";
});


// IIFE
document.getElementById("iifeBtn").addEventListener("click", function() {

    (function() {
        functionOutput.innerText =
            "IIFE: Food Menu Successfully Initialized!";
    })();

});


// Parameters and Return
document.getElementById("parameterBtn").addEventListener("click", function() {

    function welcome() {
        return "Welcome to our Canteen";
    }

    function orderFood(item, quantity) {
        return item + " - Quantity: " + quantity;
    }

    function getBill(price, quantity) {
        return price * quantity;
    }

    functionOutput.innerText =
        welcome() + " | " +
        orderFood("Masala Dosa", 2) +
        " | Bill: ₹" + getBill(60, 2);
});


// =====================================
// MODULE 3: JAVASCRIPT EVENTS
// =====================================

// Mouse Events
const eventBox = document.getElementById("eventBox");
const mouseOutput = document.getElementById("mouseOutput");

eventBox.addEventListener("click", function() {
    mouseOutput.innerText = "Click Event: Mouse clicked!";
});

eventBox.addEventListener("dblclick", function() {
    mouseOutput.innerText = "Double Click Event: Welcome!";
});

eventBox.addEventListener("mouseover", function() {
    eventBox.classList.add("active");
    mouseOutput.innerText = "Mouse Over Event: Pointer entered!";
});

eventBox.addEventListener("mouseout", function() {
    eventBox.classList.remove("active");
    mouseOutput.innerText = "Mouse Out Event: Pointer left!";
});

eventBox.addEventListener("mousedown", function() {
    mouseOutput.innerText = "Mouse Down Event: Button pressed!";
});

eventBox.addEventListener("mouseup", function() {
    mouseOutput.innerText = "Mouse Up Event: Button released!";
});


// Mouse Test Button
document.getElementById("mouseBtn").addEventListener("click", function() {

    mouseOutput.innerText =
        "Try clicking and moving your mouse inside the practice box.";

    eventBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


// Keyboard Events
const keyInput = document.getElementById("keyInput");
const keyOutput = document.getElementById("keyOutput");

keyInput.addEventListener("keydown", function(event) {
    keyOutput.innerText = "Key Down: " + event.key;
});

keyInput.addEventListener("keyup", function(event) {
    keyOutput.innerText = "Key Up: " + event.key;
});


// Form Events
const demoName = document.getElementById("demoName");
const demoCategory = document.getElementById("demoCategory");
const formOutput = document.getElementById("formOutput");

demoName.addEventListener("input", function() {
    formOutput.innerText = "Input Event: " + this.value;
});

demoName.addEventListener("focus", function() {
    this.style.background = "#eaf5e4";
});

demoName.addEventListener("blur", function() {
    this.style.background = "white";
});

demoCategory.addEventListener("change", function() {
    formOutput.innerText = "Selected: " + this.value;
});

document.getElementById("demoForm").addEventListener("submit", function(event) {

    event.preventDefault();

    formOutput.innerText =
        "Form Submitted! Welcome " + demoName.value +
        " (" + demoCategory.value + ")";
});


// Window and Document Events
window.addEventListener("load", function() {
    console.log("Page Loaded Successfully!");
});

document.addEventListener("DOMContentLoaded", function() {
    console.log("HTML Document is Ready!");
});

window.addEventListener("resize", function() {
    console.log("Window Resized!");
});

window.addEventListener("scroll", function() {
    console.log("Page Scrolled!");
});


// =====================================
// MODULE 4: EVENT TRIGGERS
// =====================================

// Inline Event
function inlineMessage() {

    document.getElementById("triggerOutput").innerText =
        "Inline Event: Button clicked successfully!";
}


// DOM Event Property
document.getElementById("domBtn").onclick = function() {

    document.getElementById("triggerOutput").innerText =
        "DOM Event Property: Event Executed!";
};


// addEventListener()
const listenerBtn = document.getElementById("listenerBtn");

function listenerMessage() {

    document.getElementById("triggerOutput").innerText =
        "addEventListener(): Event Successfully Added!";
}

listenerBtn.addEventListener("click", listenerMessage);


// removeEventListener()
document.getElementById("removeBtn").addEventListener("click", function() {

    listenerBtn.removeEventListener("click", listenerMessage);

    document.getElementById("triggerOutput").innerText =
        "Event Listener Removed Successfully!";
});


// click()
document.getElementById("autoAddBtn").addEventListener("click", function() {

    const foodButton = document.querySelector(
        '.add-btn[data-name="Chicken Biryani"]'
    );

    foodButton.click();

    document.getElementById("triggerOutput").innerText =
        "Chicken Biryani Automatically Added!";
});


// dispatchEvent()
document.getElementById("dispatchBtn").addEventListener("click", function() {

    const cartElement = document.getElementById("cart");

    const cartEvent = new Event("itemAdded");

    cartElement.dispatchEvent(cartEvent);
});

document.getElementById("cart").addEventListener("itemAdded", function() {

    document.getElementById("triggerOutput").innerText =
        "dispatchEvent(): Cart Event Triggered!";
});


// Custom Event
document.getElementById("customBtn").addEventListener("click", function() {

    const foodEvent = new CustomEvent("foodSelected", {
        detail: {
            food: "Veg Pizza",
            status: "Selected"
        }
    });

    document.dispatchEvent(foodEvent);
});

document.addEventListener("foodSelected", function(event) {

    document.getElementById("triggerOutput").innerText =
        "Custom Event: " + event.detail.food +
        " - " + event.detail.status;
});


// =====================================
// MODULE 5: POPUP BOXES
// =====================================

// Alert Box
document.getElementById("alertBtn").addEventListener("click", function() {

    alert("Welcome to Campus Canteen! Enjoy your meal.");
});


// Confirm Box
document.getElementById("confirmBtn").addEventListener("click", function() {

    let result = confirm("Do you want to continue?");

    if (result) {
        alert("Thank you! Action Confirmed.");
    } else {
        alert("Action Cancelled.");
    }
});


// Prompt Box
document.getElementById("promptBtn").addEventListener("click", function() {

    let customerName = prompt("Please enter your name:");

    if (customerName && customerName.trim() !== "") {

        document.getElementById("nameOutput").innerText =
            "Welcome, " + customerName.trim() + "!";

    } else {

        document.getElementById("nameOutput").innerText =
            "Please enter a valid name.";
    }
});


// =====================================
// FOOD MENU AND SHOPPING CART
// =====================================

// Food items and prices

const foodItems = [

    { name: "Veg Fried Rice", price: 90 },
    { name: "Chicken Biryani", price: 160 },
    { name: "Masala Dosa", price: 60 },
    { name: "Egg Dosa", price: 70 },
    { name: "Idli", price: 40 },
    { name: "Veg Noodles", price: 90 },
    { name: "Chicken Noodles", price: 130 },
    { name: "Gobi Manchurian", price: 80 },
    { name: "Paneer Fried Rice", price: 120 },
    { name: "Veg Burger", price: 90 },
    { name: "Veg Pizza", price: 130 },
    { name: "French Fries", price: 70 },
    { name: "Parotta", price: 50 },
    { name: "Aloo Bonda", price: 35 },
    { name: "Samosa", price: 25 },
    { name: "Veg Sandwich", price: 55 },
    { name: "Paneer Butter Masala", price: 140 },
    { name: "Mango Juice", price: 50 },
    { name: "Orange Juice", price: 45 },
    { name: "Chocolate Milkshake", price: 80 }

];


// Empty cart
let cart = [];


// Add Food to Cart
function addToCart(itemName) {

    let selectedFood = foodItems.find(function(food) {
        return food.name === itemName;
    });

    if (!selectedFood) return;

    let existingItem = cart.find(function(item) {
        return item.name === itemName;
    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: selectedFood.name,
            price: selectedFood.price,
            quantity: 1
        });

    }

    displayCart();
}


// Connect Add to Cart Buttons
document.querySelectorAll(".add-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        addToCart(this.dataset.name);

    });

});


// Display Cart Items
function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your basket is empty. Add your favourite food!</p>';

    }

    cart.forEach(function(item, index) {

        let total = item.price * item.quantity;

        let cartRow = document.createElement("div");

        cartRow.className = "cart-item";

        cartRow.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>₹${item.price} × ${item.quantity} = ₹${total}</p>
            </div>

            <div class="quantity-controls">

                <button class="decrease-btn" data-index="${index}">−</button>

                <span>${item.quantity}</span>

                <button class="increase-btn" data-index="${index}">+</button>

                <button class="remove-btn" data-index="${index}">Remove</button>

            </div>
        `;

        cartItems.appendChild(cartRow);

    });

    updateBill();
}


// Increase or Decrease Quantity
function changeQuantity(index, value) {

    if (!cart[index]) return;

    cart[index].quantity = value;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}


// Cart Button Events
document.getElementById("cartItems").addEventListener("click", function(event) {

    let index = Number(event.target.dataset.index);

    if (event.target.classList.contains("increase-btn")) {

        changeQuantity(index, cart[index].quantity + 1);

    }

    if (event.target.classList.contains("decrease-btn")) {

        changeQuantity(index, cart[index].quantity - 1);

    }

    if (event.target.classList.contains("remove-btn")) {

        cart.splice(index, 1);

        displayCart();

    }

});


// Calculate Bill
function updateBill() {

    let subtotal = 0;
    let totalItems = 0;

    cart.forEach(function(item) {

        subtotal += item.price * item.quantity;

        totalItems += item.quantity;

    });

    let gst = subtotal * gstRate / 100;

    let discount = subtotal * 10 / 100;

    let finalAmount = subtotal + gst - discount;


    document.getElementById("subtotal").innerText =
        "₹" + subtotal.toFixed(2);

    document.getElementById("gst").innerText =
        "₹" + gst.toFixed(2);

    document.getElementById("discount").innerText =
        "₹" + discount.toFixed(2);

    document.getElementById("finalTotal").innerText =
        "₹" + finalAmount.toFixed(2);

    document.getElementById("cartCount").innerText =
        totalItems + (totalItems === 1 ? " Item" : " Items");
}


// Search Food Items
document.getElementById("searchInput").addEventListener("input", function() {

    let searchValue = this.value.toLowerCase();

    let cards = document.querySelectorAll(".food-card");

    let visibleCount = 0;

    cards.forEach(function(card) {

        let foodName = card.dataset.name.toLowerCase();

        if (foodName.includes(searchValue)) {

            card.style.display = "block";
            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    document.getElementById("searchCount").innerText =
        visibleCount + " food items found";

});


// Place Order
document.getElementById("orderBtn").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your food basket is empty!");

        return;
    }

    let customerName = prompt("Enter your name:");

    if (!customerName || customerName.trim() === "") {

        alert("Please enter a valid name.");

        return;
    }

    let confirmation = confirm(
        "Hello " + customerName.trim() +
        "! Your total bill is " +
        document.getElementById("finalTotal").innerText +
        ". Confirm your order?"
    );

    if (confirmation) {

        let orderId = Math.floor(Math.random() * 9000) + 1000;

        alert(
            "Order Placed Successfully!\n" +
            "Customer: " + customerName.trim() +
            "\nOrder ID: " + orderId
        );

        cart = [];

        displayCart();

    } else {

        alert("Your order was cancelled.");

    }

});


// =====================================
// APPLICATION INITIALIZATION
// =====================================

(function() {

    console.log("Campus Canteen Started!");

    displayCart();

    document.getElementById("searchCount").innerText =
        foodItems.length + " food items available";

})();
