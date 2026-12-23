
// =====================================
// 1. PRODUCTS DATA
// =====================================

let products = [
    {
        id: 1,
        name: "Classic T-Shirt",
        price: 1200,
        category: "Clothes",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 2,
        name: "Blue Jeans",
        price: 2500,
        category: "Clothes",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 3500,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Sports Shoes",
        price: 4200,
        category: "Shoes",
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
    },
    {
        id: 5,
        name: "Leather Watch",
        price: 3000,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
    },
    {
        id: 6,
        name: "Hand Bag",
        price: 2800,
        category: "Bags",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 7,
        name: "Travel Backpack",
        price: 3200,
        category: "Bags",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    },
    {
        id: 8,
        name: "Wireless Headphones",
        price: 5500,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 9,
        name: "Smart Watch",
        price: 6500,
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 10,
        name: "Summer Dress",
        price: 3000,
        category: "Clothes",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500"
    }
];


// =====================================
// 2. GET HTML ELEMENTS
// =====================================

let productContainer = document.getElementById("product");
let searchInput = document.getElementById("searchInput");
let searchButton = document.getElementById("searchButton");
let cartCount = document.getElementById("cartCount");
let filterContainer = document.getElementById("filter");
let sortSelect = document.getElementById("sortSelect");


// =====================================
// 3. CART DATA
// =====================================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// =====================================
// 4. CATEGORY FILTER
// =====================================

let categories = [
    "All",
    "Clothes",
    "Shoes",
    "Accessories",
    "Bags",
    "Electronics"
];

let selectedCategory = "All";

function createCategoryFilter() {

    filterContainer.innerHTML = "";

    categories.forEach(function(category) {

        let button = document.createElement("button");

        button.textContent = category;

        if (category === selectedCategory) {
            button.classList.add("active");
        }

        button.addEventListener("click", function() {

            selectedCategory = category;

            createCategoryFilter();

            displayProducts();

        });

        filterContainer.appendChild(button);

    });

}


// =====================================
// 5. DISPLAY PRODUCTS
// =====================================

function displayProducts() {

    productContainer.innerHTML = "";

    let searchValue = searchInput.value.toLowerCase().trim();

    // Search and category filtering

    let filteredProducts = products.filter(function(product) {

        let matchSearch = product.name.toLowerCase().includes(searchValue);

        let matchCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchSearch && matchCategory;

    });


    // SORT PRODUCTS

    let sortValue = sortSelect.value;

    if (sortValue === "low") {

        filteredProducts.sort(function(a, b) {
            return a.price - b.price;
        });

    }

    else if (sortValue === "high") {

        filteredProducts.sort(function(a, b) {
            return b.price - a.price;
        });

    }


    // NO PRODUCTS FOUND

    if (filteredProducts.length === 0) {

        productContainer.innerHTML = "<h3>No products found!</h3>";

        return;

    }


    // CREATE PRODUCT CARDS

    filteredProducts.forEach(function(product) {

        let productCard = document.createElement("div");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>Category: ${product.category}</p>

            <p>Price: Rs. ${product.price}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(productCard);

    });

}


// =====================================
// 6. ADD TO CART
// =====================================

function addToCart(productId) {

    let existingProduct = cart.find(function(item) {

        return item.id === productId;

    });


    if (existingProduct) {

        existingProduct.quantity++;

    }

    else {

        let product = products.find(function(item) {

            return item.id === productId;

        });

        if (!product) return;

        cart.push({

            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            quantity: 1

        });

    }

    saveCart();

    updateCartCount();

}


// =====================================
// 7. UPDATE CART COUNT
// =====================================

function updateCartCount() {

    let totalItems = cart.reduce(function(total, product) {

        return total + product.quantity;

    }, 0);

    cartCount.textContent = totalItems;

}


// =====================================
// 8. SAVE CART
// =====================================

function saveCart() {

    localStorage.setItem("cart", JSON.stringify(cart));

}


// =====================================
// 9. SEARCH EVENTS
// =====================================

searchInput.addEventListener("input", function() {

    displayProducts();

});


searchButton.addEventListener("click", function() {

    displayProducts();

});


// =====================================
// 10. SORTING EVENT
// =====================================

sortSelect.addEventListener("change", function() {

    displayProducts();

});


// =====================================
// 11. START PROJECT
// =====================================

createCategoryFilter();

displayProducts();

updateCartCount();
