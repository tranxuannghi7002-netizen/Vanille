
// ======================================
// VANILLE - PRODUCT DATA
// ======================================

// Đường dẫn ảnh: products.html nằm trong thư mục pages
const IMAGE_PATH = "../images/products/";

const products = [

    // ===== CAKES - BÁNH KEM =====

    {
        id: 1,
        nameVi: "Bánh Pavlova",
        nameEn: "Pavlova Cake",
        price: 350000,
        weight: "100g",
        category: "cake",
        image: "pavlova.jpg"
    },
    {
        id: 2,
        nameVi: "Bánh Sacher Torte",
        nameEn: "Sacher Torte",
        price: 360000,
        weight: "115g",
        category: "cake",
        image: "sacher-torte.jpg"
    },
    {
        id: 3,
        nameVi: "Bánh Carrot",
        nameEn: "Carrot Cake",
        price: 350000,
        weight: "170g",
        category: "cake",
        image: "carrot-cake.jpg"
    },
    {
        id: 4,
        nameVi: "Bánh kem Sveta",
        nameEn: "Cake Sveta",
        price: 2880000,
        weight: "1300g",
        category: "cake",
        image: "cake-sveta.jpg"
    },
    {
        id: 5,
        nameVi: "Bánh kem dâu Vanilla",
        nameEn: "Strawberry Vanilla Cake",
        price: 450000,
        weight: "500g",
        category: "cake",
        image: "strawberry-vanilla-cake.jpg"
    },

    // ===== PASTRIES - BÁNH NGỌT =====

    {
        id: 6,
        nameVi: "Bánh Nougat Tart",
        nameEn: "Nougat Tart",
        price: 350000,
        weight: "110g",
        category: "pastry",
        image: "nougat-tart.jpg"
    },
    {
        id: 7,
        nameVi: "Pistachio Paris-Brest",
        nameEn: "Pistachio Paris-Brest",
        price: 370000,
        weight: "100g",
        category: "pastry",
        image: "pistachio-paris-brest.jpg"
    },
    {
        id: 8,
        nameVi: "Bánh tart chanh",
        nameEn: "Lemon Tart",
        price: 360000,
        weight: "110g",
        category: "pastry",
        image: "lemon-tart.jpg"
    },
    {
        id: 9,
        nameVi: "Bánh Éclair cà phê",
        nameEn: "Coffee Éclair",
        price: 210000,
        weight: "70g",
        category: "pastry",
        image: "coffee-eclair.jpg"
    },
    {
        id: 10,
        nameVi: "Bánh lê Frangipane",
        nameEn: "Pear Frangipane",
        price: 1880000,
        weight: "1400g",
        category: "pastry",
        image: "pear-frangipane.jpg"
    },

    // ===== MACARON =====

    {
        id: 11,
        nameVi: "Macaron Vanilla",
        nameEn: "Vanilla Macaron",
        price: 150000,
        weight: "15g",
        category: "macaron",
        image: "vanilla-macaron.jpg"
    },
    {
        id: 12,
        nameVi: "Macaron việt quất",
        nameEn: "Blueberry Macaron",
        price: 390000,
        weight: "130g",
        category: "macaron",
        image: "blueberry-macaron.jpg"
    },
    {
        id: 13,
        nameVi: "Macaron hạt phỉ",
        nameEn: "Hazelnut Macaron",
        price: 150000,
        weight: "15g",
        category: "macaron",
        image: "hazelnut-macaron.jpg"
    },
    {
        id: 14,
        nameVi: "Macaron mâm xôi",
        nameEn: "Raspberry Macaron",
        price: 150000,
        weight: "15g",
        category: "macaron",
        image: "raspberry-macaron.jpg"
    },

    // ===== BREAD - BÁNH MÌ =====

    {
        id: 15,
        nameVi: "Bánh Pain au Chocolat",
        nameEn: "Pain au Chocolat",
        price: 170000,
        weight: "85g",
        category: "bread",
        image: "pain-au-chocolat.jpg"
    },
    {
        id: 16,
        nameVi: "Croissant hạnh nhân",
        nameEn: "Almond Croissant",
        price: 200000,
        weight: "130g",
        category: "bread",
        image: "almond-croissant.jpg"
    },

    // ===== COOKIES - BÁNH QUY =====

    {
        id: 17,
        nameVi: "Bánh quy bơ",
        nameEn: "Butter Cookies",
        price: 180000,
        weight: "150g",
        category: "cookie",
        image: "butter-cookies.jpg"
    },
    {
        id: 18,
        nameVi: "Bánh Madeleine",
        nameEn: "Madeleine",
        price: 120000,
        weight: "80g",
        category: "cookie",
        image: "madeleine.jpg"
    },

    // ===== DRINKS - ĐỒ UỐNG =====

    {
        id: 19,
        nameVi: "Latte Vanilla",
        nameEn: "Vanilla Latte",
        price: 65000,
        weight: "250ml",
        category: "drink",
        image: "vanilla-latte.jpg"
    },
    {
        id: 20,
        nameVi: "Chocolate nóng",
        nameEn: "Hot Chocolate",
        price: 75000,
        weight: "250ml",
        category: "drink",
        image: "hot-chocolate.jpg"
    },

    // ===== NEW PRODUCTS =====

    {
        id: 21,
        nameVi: "Bánh mì Brioche",
        nameEn: "Brioche",
        price: 180000,
        weight: "120g",
        category: "bread",
        image: "brioche.jpg"
    },

    {
        id: 22,
        nameVi: "Bánh Canelé",
        nameEn: "Canelé de Bordeaux",
        price: 95000,
        weight: "60g",
        category: "pastry",
        image: "canele.jpg"
    },

    {
        id: 23,
        nameVi: "Bánh táo Pháp",
        nameEn: "Chausson aux Pommes",
        price: 120000,
        weight: "100g",
        category: "pastry",
        image: "chausson-aux-pommes.jpg"
    },

    {
        id: 24,
        nameVi: "Bánh hạnh nhân Financier",
        nameEn: "Almond Financier",
        price: 85000,
        weight: "50g",
        category: "cookie",
        image: "financier.jpg"
    },

    {
        id: 25,
        nameVi: "Mocha đá",
        nameEn: "Iced Mocha",
        price: 75000,
        weight: "250ml",
        category: "drink",
        image: "iced-mocha.jpg"
    }

];


// ======================================
// 2. LANGUAGE
// ======================================

let currentLang = localStorage.getItem("vanilleLang") || "vi";
let currentCategory = "all";
let currentSort = "default";
let searchKeyword = "";


// ======================================
// 3. HTML ELEMENTS
// ======================================

const productList = document.getElementById("product-list");
const noProduct = document.getElementById("no-product");

const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-products");

const categoryButtons = document.querySelectorAll(".filter-btn");
const languageButtons = document.querySelectorAll(".lang-btn");


// ======================================
// 4. TRANSLATIONS
// ======================================

const translations = {

    vi: {
        search: "Tìm kiếm sản phẩm...",
        add: "Thêm vào giỏ",
        empty: "Không tìm thấy sản phẩm.",
        home: "Trang chủ",
        products: "Sản phẩm",
        about: "Giới thiệu",
        contact: "Liên hệ",
        cart: "Giỏ hàng",
        subtitle: "THE ART OF FRENCH PÂTISSERIE",
        title: "Bộ sưu tập bánh ngọt",
        description: "Khám phá thế giới bánh ngọt tinh tế của VANILLE.",
        all: "Tất cả",
        categories: {
            cake: "Bánh kem",
            pastry: "Bánh ngọt",
            macaron: "Macaron",
            bread: "Bánh mì",
            cookie: "Bánh quy",
            drink: "Đồ uống"
        },
        sort: [
            "Sắp xếp mặc định",
            "Giá thấp đến cao",
            "Giá cao đến thấp"
        ]
    },

    en: {
        search: "Search products...",
        add: "Add to cart",
        empty: "No products found.",
        home: "Home",
        products: "Products",
        about: "About",
        contact: "Contact",
        cart: "Shopping Cart",
        subtitle: "THE ART OF FRENCH PÂTISSERIE",
        title: "Our Sweet Collection",
        description: "Discover the exquisite world of VANILLE pastries.",
        all: "All",
        categories: {
            cake: "Cake",
            pastry: "Pastry",
            macaron: "Macaron",
            bread: "Bread",
            cookie: "Cookie",
            drink: "Drink"
        },
        sort: [
            "Default sorting",
            "Price: Low to High",
            "Price: High to Low"
        ]
    }

};


// ======================================
// 5. UPDATE LANGUAGE
// ======================================

function updateLanguage() {

    const t = translations[currentLang];

    // Search
    searchInput.placeholder = t.search;

    // Category buttons
    categoryButtons.forEach(button => {

        const category = button.dataset.category;

        button.textContent = category === "all"
            ? t.all
            : t.categories[category];

    });

    // Sort options
    sortSelect.options[0].textContent = t.sort[0];
    sortSelect.options[1].textContent = t.sort[1];
    sortSelect.options[2].textContent = t.sort[2];

    // Header and introduction
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (t[key]) {
            element.textContent = t[key];
        }

    });

    // Language buttons
    languageButtons.forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.lang === currentLang
        );

    });

    // Footer
    const footer = document.querySelector(".product-footer");

    if (footer) {

        const paragraphs = footer.querySelectorAll("p");

        if (paragraphs.length >= 3) {

            paragraphs[0].textContent = "FRENCH PÂTISSERIE & CAFÉ";

            paragraphs[1].textContent = currentLang === "vi"
                ? "Một chút ngọt ngào trong từng khoảnh khắc."
                : "A little sweetness in every moment.";

            paragraphs[2].textContent = "© 2026 VANILLE. All rights reserved.";

        }

    }

    displayProducts();

}


// ======================================
// 6. FILTER PRODUCTS
// ======================================

function filterProducts() {

    let result = [...products];

    // SEARCH
    if (searchKeyword.trim() !== "") {

        const keyword = searchKeyword
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d");

        result = result.filter(product => {

            const nameVi = product.nameVi
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/đ/g, "d");

            const nameEn = product.nameEn.toLowerCase();

            return nameVi.includes(keyword) ||
                   nameEn.includes(keyword);

        });

    }

    // CATEGORY
    if (currentCategory !== "all") {

        result = result.filter(product =>
            product.category === currentCategory
        );

    }

    // SORT
    if (currentSort === "low") {

        result.sort((a, b) => a.price - b.price);

    }

    else if (currentSort === "high") {

        result.sort((a, b) => b.price - a.price);

    }

    return result;

}


// ======================================
// 7. DISPLAY PRODUCTS
// ======================================

function displayProducts() {

    if (!productList) return;

    productList.innerHTML = "";

    const result = filterProducts();

    const t = translations[currentLang];

    // NO PRODUCT
    if (result.length === 0) {

        noProduct.hidden = false;
        noProduct.textContent = t.empty;

        return;

    }

    noProduct.hidden = true;

    result.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        const productName = currentLang === "vi"
            ? product.nameVi
            : product.nameEn;

        const buttonText = t.add;

        card.innerHTML = `

            <div class="product-top">

                <h3 class="product-name">
                    ${productName}
                </h3>

                <button class="add-btn">
                    ${buttonText}
                </button>

            </div>

            <img
                src="${IMAGE_PATH + product.image}"
                alt="${productName}"
                class="product-image"
                loading="lazy"
            >

            <div class="product-bottom">

                <span>
                    ${product.price.toLocaleString("vi-VN")}đ
                </span>

                <span>
                    ${product.weight}
                </span>

            </div>

        `;

        // IMAGE ERROR
        const image = card.querySelector(".product-image");

        image.addEventListener("error", () => {
            console.error("Không tìm thấy ảnh:", product.image);
        });

        // ADD TO CART
        const addButton = card.querySelector(".add-btn");

        addButton.addEventListener("click", function() {

            let cart = JSON.parse(
                localStorage.getItem("vanilleCart")
            ) || [];

            const existingProduct = cart.find(
                item => item.id === product.id
            );

            if (existingProduct) {

                existingProduct.quantity += 1;

            } else {

                cart.push({
                    id: product.id,
                    nameVi: product.nameVi,
                    nameEn: product.nameEn,
                    price: product.price,
                    image: product.image,
                    weight: product.weight,
                    quantity: 1
                });

            }

            localStorage.setItem(
                "vanilleCart",
                JSON.stringify(cart)
            );

            updateCartCount();


        });

        productList.appendChild(card);

    });

}


// ======================================
// 8. SEARCH EVENT
// ======================================

searchInput.addEventListener("input", function() {

    searchKeyword = this.value;

    displayProducts();

});


// ======================================
// 9. CATEGORY EVENT
// ======================================

categoryButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentCategory = this.dataset.category;

        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        displayProducts();

    });

});


// ======================================
// 10. SORT EVENT
// ======================================

sortSelect.addEventListener("change", function() {

    currentSort = this.value;

    displayProducts();

});


// ======================================
// 11. LANGUAGE EVENT
// ======================================

languageButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentLang = this.dataset.lang;
        localStorage.setItem("language", currentLang);

        updateLanguage();

    });

});


// ======================================
// UPDATE CART COUNT
// ======================================

function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    const cart = JSON.parse(
        localStorage.getItem("vanilleCart")
    ) || [];

    const total = cart.reduce(
        (sum, item) => sum + (Number(item.quantity) || 0),
        0
    );

    cartCount.textContent = total;

}


// ======================================
// 12. INITIALIZE
// ======================================

currentLang = localStorage.getItem("language") || "vi";

updateLanguage();
updateCartCount();

console.log("VANILLE: " + products.length + " products loaded.");
