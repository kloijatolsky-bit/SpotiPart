const products = [
    {
        id: 1,
        name: "Dog Kibble",
        category: "Food",
        price: 649,
        emoji: "🥣",
        desc: "Nutritious everyday food for adult dogs."
    },
    {
        id: 2,
        name: "Cat Treats",
        category: "Food",
        price: 189,
        emoji: "🐟",
        desc: "Delicious treats for your feline friend."
    },
    {
        id: 3,
        name: "Pet Shampoo",
        category: "Grooming",
        price: 299,
        emoji: "🫧",
        desc: "Gentle shampoo for bath time."
    },
    {
        id: 4,
        name: "Paw Balm",
        category: "Grooming",
        price: 229,
        emoji: "🧴",
        desc: "Care for dry paws and noses."
    },
    {
        id: 5,
        name: "Dog Rope Toy",
        category: "Toys",
        price: 159,
        emoji: "🪢",
        desc: "Fun rope toy for active dogs."
    },
    {
        id: 6,
        name: "Cat Feather Wand",
        category: "Toys",
        price: 129,
        emoji: "🪶",
        desc: "Interactive toy for playful cats."
    },
    {
        id: 7,
        name: "Cozy Pet Bed",
        category: "Accessories",
        price: 899,
        emoji: "🛏️",
        desc: "A comfortable bed for your pet."
    },
    {
        id: 8,
        name: "Pet Leash",
        category: "Accessories",
        price: 349,
        emoji: "🦮",
        desc: "Perfect for everyday walks."
    },
    {
        id: 9,
        name: "Food Bowl",
        category: "Accessories",
        price: 219,
        emoji: "🍽️",
        desc: "Durable bowl for feeding time."
    },
    {
        id: 10,
        name: "Grooming Brush",
        category: "Grooming",
        price: 279,
        emoji: "🪮",
        desc: "Helps keep your pet's coat neat."
    },
    {
        id: 11,
        name: "Kitten Food",
        category: "Food",
        price: 429,
        emoji: "🐾",
        desc: "Food option for growing kittens."
    },
    {
        id: 12,
        name: "Squeaky Ball",
        category: "Toys",
        price: 99,
        emoji: "🎾",
        desc: "A playful ball for fetch and fun."
    }
];

// VARIABLES

let activeCategory = "All";
let cart = {};

// FORMAT PRICE

function money(amount) {
    return "₱" + amount.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// DISPLAY CATEGORIES

function renderCategories() {

    const categories = [
        "All",
        ...new Set(products.map(product => product.category))
    ];

    document.getElementById("categories").innerHTML =
        categories.map(category => `
            <button
                class="chip ${activeCategory === category ? "active" : ""}"
                onclick="setCategory('${category}')">
                ${category}
            </button>
        `).join("");
}

// SELECT CATEGORY

function setCategory(category) {

    activeCategory = category;

    renderCategories();
    renderProducts();
}

// DISPLAY PRODUCTS

function renderProducts() {

    const search = document
        .getElementById("search")
        .value.toLowerCase();

    const sort = document.getElementById("sort").value;

    let filteredProducts = products.filter(product => {

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        const matchesSearch =
            (product.name + " " +
            product.category + " " +
            product.desc)
            .toLowerCase()
            .includes(search);

        return matchesCategory && matchesSearch;
    });

    // SORT PRODUCTS

    if (sort === "low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    const productContainer =
        document.getElementById("products");

    if (filteredProducts.length === 0) {

        productContainer.innerHTML =
            `<p class="muted">No products found.</p>`;

        return;
    }

    productContainer.innerHTML =
        filteredProducts.map(product => `
            <div class="product">

                <div class="product-art">
                    ${product.emoji}
                </div>

                <h3>${product.name}</h3>

                <p class="desc">
                    ${product.desc}
                </p>

                <div class="price-row">

                    <span class="price">
                        ${money(product.price)}
                    </span>

                    <button
                        class="add"
                        onclick="addToCart(${product.id})">
                        + Add
                    </button>

                </div>

            </div>
        `).join("");
}

// ADD PRODUCT TO CART

function addToCart(id) {

    cart[id] = (cart[id] || 0) + 1;

    updateCart();
    openCart();
}

// UPDATE SHOPPING CART

function updateCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    let count = 0;
    let subtotal = 0;

    const entries = Object.entries(cart)
        .filter(([id, quantity]) => quantity > 0);

    entries.forEach(([id, quantity]) => {

        const product = products.find(
            item => item.id === Number(id)
        );

        count += quantity;
        subtotal += product.price * quantity;

    });

    cartCount.textContent = count;

    // DISPLAY CART ITEMS

    if (entries.length === 0) {

        cartItems.innerHTML = `
            <div class="empty">
                <h3>🛒 Your cart is empty</h3>
                <p>Add something lovely for your pet!</p>
            </div>
        `;

    } else {

        cartItems.innerHTML = entries.map(
            ([id, quantity]) => {

                const product = products.find(
                    item => item.id === Number(id)
                );

                return `
                    <div class="cart-item">

                        <div class="mini-art">
                            ${product.emoji}
                        </div>

                        <div>
                            <b>${product.name}</b>

                            <br>

                            <small>
                                ${money(product.price)} each
                            </small>

                            <div class="qty">

                                <button onclick="changeQty(${id}, -1)">
                                    −
                                </button>

                                <span>${quantity}</span>

                                <button onclick="changeQty(${id}, 1)">
                                    +
                                </button>

                            </div>
                        </div>

                        <button
                            class="remove"
                            onclick="removeItem(${id})">
                            Remove
                        </button>

                    </div>
                `;

            }
        ).join("");

    }

    // DISPLAY SUBTOTAL

    document.getElementById("subtotal")
        .textContent = money(subtotal);

    // DISABLE CHECKOUT WHEN CART IS EMPTY

    const checkoutButton =
        document.querySelector(".checkout");

    checkoutButton.disabled = entries.length === 0;

    checkoutButton.style.opacity =
        entries.length === 0 ? "0.5" : "1";
}

// CHANGE PRODUCT QUANTITY

function changeQty(id, amount) {

    cart[id] = (cart[id] || 0) + amount;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    updateCart();
}

// REMOVE PRODUCT

function removeItem(id) {

    delete cart[id];

    updateCart();
}

// OPEN CART

function openCart() {

    document
        .getElementById("cartOverlay")
        .classList.add("show");
}

// CLOSE CART

function closeCart() {

    document
        .getElementById("cartOverlay")
        .classList.remove("show");
}

// OPEN CHECKOUT

function checkout() {

    if (Object.keys(cart).length === 0) {
        return;
    }

    closeCart();

    document
        .getElementById("checkoutModal")
        .classList.add("show");
}

// CLOSE CHECKOUT

function closeCheckout() {

    document
        .getElementById("checkoutModal")
        .classList.remove("show");
}

// PLACE ORDER

function placeOrder(event) {

    event.preventDefault();

    const name =
        document.getElementById("customerName").value;

    const email =
        document.getElementById("customerEmail").value;

    const address =
        document.getElementById("customerAddress").value;

    let total = 0;

    Object.entries(cart).forEach(([id, quantity]) => {

        const product = products.find(
            item => item.id === Number(id)
        );

        total += product.price * quantity;

    });

    if (Object.keys(cart).length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    // DEMO ORDER CONFIRMATION

    alert(
        "Thank you for shopping at PawMart!\n\n" +
        "Customer: " + name + "\n" +
        "Email: " + email + "\n" +
        "Address: " + address + "\n" +
        "Total: " + money(total) + "\n\n" +
        "Your demo order has been recorded!"
    );

    // CLEAR CART

    cart = {};

    updateCart();

    closeCheckout();

    document.getElementById("checkoutForm").reset();

}

// INITIALIZE WEBSITE

renderCategories();
renderProducts();
updateCart();