// CART PAGE

let cartContainer = document.getElementById("cartContainer");

// Get cart from localStorage

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {
    cartContainer.innerHTML = "";

    // Empty cart

    if (cart.length === 0) {
        cartContainer.innerHTML = `

            <div class="empty-cart">
                <h2>Your cart is empty</h2>
                <a href="index.html">
                    <button>Continue Shopping</button>
                </a>
            </div>
        `;
        return;
    }

    let heading = document.createElement("h2");
    heading.textContent = "Your Shopping Cart";
    cartContainer.appendChild(heading);

    // Display each product

    cart.forEach(function(product) {
        let cartItem = document.createElement("div");
        cartItem.className = "cart-item";
        let itemTotal = product.price * product.quantity;
        cartItem.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
            >
            <div>
                <h3>${product.name}</h3>
                <p>
                    Price: Rs. ${product.price}
                </p>
                <p>
                    Item Total: Rs. ${itemTotal}
                </p>
            </div>
            <div class="quantity">
                <button
                    onclick="decreaseQuantity(${product.id})">
                    −
                </button>
                <span>
                    ${product.quantity}
                </span>
                <button
                    onclick="increaseQuantity(${product.id})">
                    +
                </button>
            </div>
            <button
                class="remove-btn"
                onclick="removeFromCart(${product.id})">
                Remove
            </button>
        `;
        cartContainer.appendChild(cartItem);
    });

    // CALCULATIONS

    let totalItems = cart.reduce(function(total, product) {
        return total + product.quantity;
    }, 0);

    let subtotal = cart.reduce(function(total, product) {
        return total +
            (product.price * product.quantity);
    }, 0);

    let summary = document.createElement("div");
    summary.className = "cart-summary";
    summary.innerHTML = `
        <h2>Cart Summary</h2>
        <p> Total Items: ${totalItems} </p>
        <p> Subtotal: Rs. ${subtotal} </p>
        <h2> Total: Rs. ${subtotal} </h2>
    `;
    cartContainer.appendChild(summary);
}

// INCREASE QUANTITY

function increaseQuantity(productId) {
    let product = cart.find(function(item) {
        return item.id === productId;
    });
    if (product) {
        product.quantity++;
    }
    saveCart();
    displayCart();
}

// DECREASE QUANTITY

function decreaseQuantity(productId) {
    let product = cart.find(function(item) {
        return item.id === productId;
    });
    if (!product) {
        return;
    }
    if (product.quantity > 1) {
        product.quantity--;
    }
    else {
        removeFromCart(productId);
        return;
    }
    saveCart();
    displayCart();
}

// REMOVE PRODUCT

function removeFromCart(productId) {
    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    saveCart();
    displayCart();
}

// SAVE CART

function saveCart() {
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}

// START

displayCart();