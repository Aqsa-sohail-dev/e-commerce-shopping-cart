
// =====================================
// 1. GET CART CONTAINER
// =====================================

let cartContainer = document.getElementById("cartContainer");


// =====================================
// 2. GET CART FROM LOCAL STORAGE
// =====================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];


// =====================================
// 3. DISPLAY CART
// =====================================

function displayCart() {

    cartContainer.innerHTML = "";


    // CHECK EMPTY CART

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">

                <h2>Your Cart is Empty 🛒</h2>

                <p>You haven't added any products yet.</p>

                <br>

                <a href="index.html" class="shop-btn">
                    Continue Shopping
                </a>

            </div>
        `;

        return;

    }


    // CART HEADING

    let heading = document.createElement("h2");

    heading.textContent = "Your Shopping Cart";

    heading.style.marginBottom = "25px";

    cartContainer.appendChild(heading);


    // DISPLAY EACH PRODUCT

    cart.forEach(function(product) {

        let cartItem = document.createElement("div");

        cartItem.className = "cart-item";


        let itemTotal = product.price * product.quantity;


        cartItem.innerHTML = `

            <img src="${product.image}" alt="${product.name}">

            <div>

                <h3>${product.name}</h3>

                <p>Price: Rs. ${product.price}</p>

                <p>Item Total: Rs. ${itemTotal}</p>

            </div>

            <div class="quantity">

                <button onclick="decreaseQuantity(${product.id})">
                    −
                </button>

                <span>${product.quantity}</span>

                <button onclick="increaseQuantity(${product.id})">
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


    // =====================================
    // 4. CALCULATE TOTAL ITEMS
    // =====================================

    let totalItems = cart.reduce(function(total, product) {

        return total + product.quantity;

    }, 0);


    // =====================================
    // 5. CALCULATE SUBTOTAL
    // =====================================

    let subtotal = cart.reduce(function(total, product) {

        return total + (product.price * product.quantity);

    }, 0);


    // =====================================
    // 6. CART SUMMARY
    // =====================================

    let summary = document.createElement("div");

    summary.className = "cart-summary";


    summary.innerHTML = `

        <h2>Cart Summary</h2>

        <p>Total Items: ${totalItems}</p>

        <p>Subtotal: Rs. ${subtotal}</p>

        <h2>Total: Rs. ${subtotal}</h2>

    `;


    cartContainer.appendChild(summary);

}


// =====================================
// 7. INCREASE QUANTITY
// =====================================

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


// =====================================
// 8. DECREASE QUANTITY
// =====================================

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


// =====================================
// 9. REMOVE PRODUCT
// =====================================

function removeFromCart(productId) {

    cart = cart.filter(function(item) {

        return item.id !== productId;

    });


    saveCart();

    displayCart();

}


// =====================================
// 10. SAVE CART
// =====================================

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

}


// =====================================
// 11. START CART PAGE
// =====================================

displayCart();
