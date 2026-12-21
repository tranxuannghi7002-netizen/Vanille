// ======================================
// VANILLE - BILINGUAL SHOPPING CART
// ======================================

const CART_KEY = "vanilleCart";

let currentLang = localStorage.getItem("vanilleLang") || "vi";

const cartItems = document.getElementById("cart-items");
const emptyCart = document.getElementById("empty-cart");
const cartSummary = document.getElementById("cart-summary");

const subtotalElement = document.getElementById("subtotal");
const totalElement = document.getElementById("total-price");

// ======================================
// TRANSLATIONS
// ======================================

const cartTranslations = {
    vi: {
        home: "Trang chủ",
        products: "Sản phẩm",
        about: "Giới thiệu",
        contact: "Liên hệ",
        continue: "Tiếp tục mua hàng",

        subtitle: "VANILLE — FRENCH PÂTISSERIE",
        heading: "SHOPPING CART",
        description: "Những điều ngọt ngào bạn đã chọn.",

        yourCart: "Giỏ hàng của bạn",
        continueShopping: "← Tiếp tục mua sắm",

        product: "Sản phẩm",
        price: "Đơn giá",
        quantity: "Số lượng",
        subtotal: "Thành tiền",

        emptyTitle: "Giỏ hàng đang trống",
        emptyDescription: "Hãy chọn cho mình những chiếc bánh thật ngọt ngào nhé!",
        discover: "KHÁM PHÁ SẢN PHẨM",

        temporaryTotal: "Tạm tính",
        shipping: "Phí vận chuyển",
        shippingNote: "Được xác nhận khi đặt hàng",
        grandTotal: "TỔNG CỘNG",

        priceNote: "* Giá sản phẩm được tính bằng Việt Nam Đồng (VND).",
        checkout: "TIẾN HÀNH ĐẶT HÀNG →",

        remove: "Xóa sản phẩm",
        added: "Đã cập nhật giỏ hàng!",
        checkoutMessage: "Cảm ơn bạn đã lựa chọn VANILLE!"
    },

    en: {
        home: "Home",
        products: "Products",
        about: "About",
        contact: "Contact",
        continue: "Continue Shopping",

        subtitle: "VANILLE — FRENCH PÂTISSERIE",
        heading: "SHOPPING CART",
        description: "The sweet moments you've chosen.",

        yourCart: "Your Shopping Cart",
        continueShopping: "← Continue Shopping",

        product: "Product",
        price: "Price",
        quantity: "Quantity",
        subtotal: "Subtotal",

        emptyTitle: "Your cart is empty",
        emptyDescription: "Discover something sweet from VANILLE!",
        discover: "EXPLORE PRODUCTS",

        temporaryTotal: "Subtotal",
        shipping: "Shipping",
        shippingNote: "Confirmed at checkout",
        grandTotal: "TOTAL",

        priceNote: "* Product prices are displayed in Vietnamese Dong (VND).",
        checkout: "PROCEED TO CHECKOUT →",

        remove: "Remove product",
        added: "Your cart has been updated!",
        checkoutMessage: "Thank you for choosing VANILLE!"
    }
};

// ======================================
// GET / SAVE CART
// ======================================

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// ======================================
// FORMAT PRICE
// ======================================

function formatPrice(price) {
    return Number(price).toLocaleString("vi-VN") + "đ";
}

// ======================================
// RESOLVE IMAGE (URL tuyệt đối hoặc file local)
// ======================================

function resolveImage(src) {
    if (!src) return "../images/products/placeholder.jpg";
    if (/^(https?:)?\/\//i.test(src) || src.startsWith("../") || src.startsWith("/") || src.startsWith("data:")) {
        return src;
    }
    return `../images/products/${src}`;
}

// ======================================
// GET PRODUCT NAME (fallback nhiều khóa)
// ======================================

function getProductName(product) {
    if (currentLang === "vi") {
        return product.nameVi || product.nameEn || product.name || "";
    }
    return product.nameEn || product.nameVi || product.name || "";
}

// ======================================
// UPDATE LANGUAGE
// ======================================

function updateCartLanguage() {
    const t = cartTranslations[currentLang] || cartTranslations.vi;
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (t[key]) element.textContent = t[key];
    });

    document.querySelectorAll(".lang-btn").forEach(button => {
        button.classList.toggle("active", button.dataset.lang === currentLang);
    });

    localStorage.setItem("vanilleLang", currentLang);
    localStorage.setItem("language", currentLang);

    displayCart();
}

// ======================================
// LANGUAGE BUTTON EVENTS
// ======================================

document.querySelectorAll(".lang-btn").forEach(button => {
    button.addEventListener("click", function () {
        currentLang = this.dataset.lang;
        updateCartLanguage();
    });
});

// ======================================
// DISPLAY CART
// ======================================

function displayCart() {
    const cart = getCart();
    const t = cartTranslations[currentLang] || cartTranslations.vi;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        emptyCart.hidden = false;
        cartSummary.hidden = true;
        updateHeaderCartCount();
        return;
    }

    emptyCart.hidden = true;
    cartSummary.hidden = false;

    let total = 0;

    cart.forEach(product => {
        const quantity = Number(product.quantity) || 1;
        const unitPrice = Number(product.price) || 0;
        const lineTotal = unitPrice * quantity;
        total += lineTotal;

        const productName = getProductName(product);

        const item = document.createElement("div");
        item.className = "cart-item";

        item.innerHTML = `
            <div class="cart-product">
                <img src="${resolveImage(product.image)}" alt="${productName}">
                <div>
                    <h3>${productName}</h3>
                    <small>${product.weight || ""}</small>
                </div>
            </div>

            <div class="cart-price">
                ${formatPrice(unitPrice)}
            </div>

            <div class="cart-quantity">
                <div class="quantity-control">
                    <button class="minus-btn" type="button" aria-label="Giảm">−</button>
                    <span>${quantity}</span>
                    <button class="plus-btn" type="button" aria-label="Tăng">+</button>
                </div>
            </div>

            <div class="cart-line-total">
                ${formatPrice(lineTotal)}
            </div>

            <button
                class="remove-item"
                type="button"
                title="${t.remove}"
                aria-label="${t.remove}">
                ×
            </button>
        `;

        item.querySelector(".minus-btn").addEventListener("click", () => {
            changeQuantity(product.id, -1);
        });

        item.querySelector(".plus-btn").addEventListener("click", () => {
            changeQuantity(product.id, 1);
        });

        item.querySelector(".remove-item").addEventListener("click", () => {
            removeProduct(product.id);
        });

        cartItems.appendChild(item);
    });

    subtotalElement.textContent = formatPrice(total);
    totalElement.textContent = formatPrice(total);

    updateHeaderCartCount();
}

// ======================================
// CHANGE QUANTITY
// ======================================

function changeQuantity(id, amount) {
    let cart = getCart();
    const product = cart.find(item => item.id === id);
    if (!product) return;

    product.quantity = (Number(product.quantity) || 1) + amount;

    if (product.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    saveCart(cart);
    displayCart();
}

// ======================================
// REMOVE PRODUCT
// ======================================

function removeProduct(id) {
    const cart = getCart().filter(item => item.id !== id);
    saveCart(cart);
    displayCart();
}

// ======================================
// CART COUNT
// ======================================

function updateHeaderCartCount() {
    const count = document.getElementById("cart-count");
    if (!count) return;

    const cart = getCart();
    const total = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
    count.textContent = total;
}

// ======================================
// CHECKOUT
// ======================================

const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
        const cart = getCart();
        if (cart.length === 0) return;

        localStorage.setItem("vanilleCheckout", JSON.stringify(cart));
        localStorage.setItem("vanilleLang", currentLang);

        window.location.href = "checkout.html";
    });
}

// ======================================
// INITIALIZE
// ======================================

updateCartLanguage();
updateHeaderCartCount();

console.log("VANILLE LUXURY CART READY!");