const products = [
    { name: "Увлажняющий крем", price: 1200, category: "уход" },
    { name: "Помада", price: 800, category: "косметика" }
];

let cart = [];

function saveCartToLocalStorage() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
}

const getCartTotal = () => cart.reduce((sum, item) => sum + item.price, 0);

const renderCart = () => {
    const cartItemsEl = document.getElementById("cartItems");
    const totalEl = document.getElementById("total");
    cartItemsEl.innerHTML = "";
    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} — ${item.price} руб.`;
        cartItemsEl.appendChild(li);
    });
    totalEl.textContent = `Итого: ${getCartTotal()} руб.`;
};

const addToCart = (product) => {
    cart.push(product);
    renderCart();
    saveCartToLocalStorage();
};

document.getElementById("categoryFilter").addEventListener("change", (e) => {
    const selected = e.target.value;
    document.querySelectorAll(".product").forEach(productDiv => {
        const category = productDiv.dataset.category;
        if (selected === "all" || category === selected) {
            productDiv.style.display = "block";
        } else {
            productDiv.style.display = "none";
        }
    });
});

document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", (e) => {
        const productDiv = e.target.closest(".product");
        const name = productDiv.dataset.name;
        const price = Number(productDiv.dataset.price);
        addToCart({ name, price });
    });
});

document.getElementById("clearCart").addEventListener("click", () => {
    cart = [];
    renderCart();
    saveCartToLocalStorage();
});

document.getElementById("payButton").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Корзина пуста");
    } else {
        alert("Покупка прошла успешно!");
        cart = [];
        renderCart();
        saveCartToLocalStorage();
    }
});

loadCartFromLocalStorage();